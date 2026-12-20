# Index des fiches de la suite

<!-- Généré par scripts/check_skills.py --fix à partir des tables de routage des SKILL.md. Ne pas modifier à la main. -->

Utilisation : repérer la ligne qui correspond à la tâche, charger le SKILL.md du skill indiqué, puis seulement la fiche citée. Les chemins sont relatifs au dossier où les skills sont installés. Si le skill n'est pas installé, le signaler à l'utilisateur.

## academic-writing

Accompagnement d'un écrit académique (mémoire, rapport de recherche, dossier de projet, livrable noté d'école ou d'université) — matrice des consignes et de la grille d'évaluation, problématique et plan, revue de littérature avec références toutes vérifiées (…

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `academic-writing/references/01-cadrage-consignes-plan.md` | Matrice « exigence → section » tirée des consignes et de la grille, types d'écrits, problématique, question de recherche, plan, rétroplanning jusqu'au dépôt | Toujours, au démarrage d'un écrit ou à la reprise d'un brouillon |
| `academic-writing/references/02-recherche-litterature-sources.md` | Où chercher (Google Scholar, HAL, Cairn, Persée, OpenEdition, theses.fr, bases de l'école), équation de recherche, évaluer une source, vérifier chaque référence (DOI, ISBN, URL),… | Avant d'écrire l'état de l'art, et à chaque nouvelle source citée |
| `academic-writing/references/03-citations-bibliographie-apa7.md` | APA 7 en français (citations dans le texte, bibliographie par type de document), citation directe ou paraphrase, autres normes à la demande, outils de gestion | À chaque citation, et à la relecture de la bibliographie |
| `academic-writing/references/04-gabarit-word-verification.md` | Gabarit Word ou équivalent (styles, sommaire, pagination par sections, légendes et renvois, annexes, export PDF) et script de vérification `assets/verifier_livrable.py` | À la mise en forme, et avant chaque envoi au tuteur ou dépôt |
| `academic-writing/references/05-retours-versions-groupe.md` | Tableau de suivi des retours du tuteur, versions datées, travail de groupe (répartition, traçabilité des contributions), préparation de la défense individuelle et de la soutenance | Dès qu'un retour arrive, qu'une version part, ou que l'écrit est collectif |
| `academic-writing/references/06-integrite-ia-chiffres.md` | Plagiat et auto-plagiat, détecteurs de similarité et leurs limites, reformulation honnête, déclaration d'usage de l'IA, statut observé / simulé / supposé de chaque chiffre | Toujours avant un dépôt ; dès qu'un chiffre, un extrait réutilisé ou une aide de l'IA entre dans le texte |

## api-data-architecture

Référentiel d'ingénierie des données, modélisation relationnelle/locale (SQLite/PostgreSQL), migrations sans perte, transactions ACID et accès concurrents, contrats d'API REST/JSON (OpenAPI 3.1, RFC 9457) et conformité RGPD Privacy-by-Design. À activer dès qu…

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `api-data-architecture/references/00-index-persistance-preuves.md` | Taxonomie des preuves [N1] à [N6] · Principes ACID & fondements Local-First · Règles de cohérence stricte avec le cahier des charges | Toujours obligatoire dès l'activation du skill |
| `api-data-architecture/references/01-modelisation-indexation-migrations.md` | Normalisation relationnelle (3NF mesurée) · Typage strict (UUIDv7/v4, décimaux exacts, UTC ISO 8601) · Contraintes (FOREIGN KEY, UNIQUE, CHECK) & indexation · Protocole de migrati… | Dès qu'on crée ou modifie un schéma SQLite / PostgreSQL / IndexedDB |
| `api-data-architecture/references/02-contrats-api-erreurs-pagination.md` | Conception d'API REST/JSON claire · En-têtes d'idempotence (Idempotency-Key) · Pagination par curseur ou pages bornées · Codes HTTP sémantiques et format d'erreur RFC 9457 | Dès qu'on conçoit ou documente des endpoints ou échanges front/back |
| `api-data-architecture/references/03-privacy-chiffrement-sauvegardes-rgpd.md` | Privacy by Design (RGPD Art. 5 & 25) & minimisation · Chiffrement au repos et en transit · Anonymisation / Soft-Delete et conservation légale · Sauvegardes, restauration et export… | Dès que l'application stocke des données utilisateurs ou sensibles |
| `api-data-architecture/references/04-transactions-acid.md` | Garanties ACID, délimitation d'une transaction autour d'une opération métier, effets externes après validation (outbox), niveaux d'isolation PostgreSQL et SQLite, verrouillage opt… | Toute écriture multi-tables, paiement, stock, réservation, accès concurrents ou import |
| `api-data-architecture/references/05-local-first-et-plans-bdd.md` | Plans d'exécution EXPLAIN, index composites ordonnés, zéro N+1 (#138), stockage Local-First durable, file hors ligne idempotente et résolution de conflits (#140) | Requête SQL critique, optimisation d'index, application hors ligne ou Local-First |
| `api-data-architecture/references/06-pipelines-gouvernance-contrats-et-privacy.md` | Pipelines idempotents et lignage (#159), gouvernance & contrats de données/API (#141, #161), Privacy by Design et rétention (#154) | Import/ETL, API versionnée, dictionnaire de données ou cycle de vie RGPD |

## blind-journey-audit

Faire auditer une application par une IA qui n'y a pas accès, à partir d'une description textuelle complète du parcours utilisateur (écrans, clics, états), pour obtenir un regard extérieur sur l'UX, l'accessibilité et l'éthique. Pour « fais auditer l'app à l'…

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `blind-journey-audit/references/01-gabarit-prompt.md` | Gabarit de prompt prêt à remplir, avec rôle, contexte, parcours, format de réponse | Toujours, pour rédiger |
| `blind-journey-audit/references/02-exploiter-les-retours.md` | Tri des remarques, plan de corrections, validation protocole, limites | Quand les retours des IA sont reçus |

## brand-ui-redesign

Repartir de zéro sur la marque ET l’interface d’un produit existant. Refonte globale associant positionnement, logo, charte, design system, maquettes et migration. Pour une page seule, conserver le périmètre de la page.

Pas de fiche listée dans la table de routage : lire le SKILL.md.

## clean-code-security

Écrire, nettoyer, refactoriser ou sécuriser du code source : lisibilité, architecture (KISS, SOLID), failles (OWASP, injection, mots de passe), secrets laissés dans le code, fichiers morts. À charger avant de toucher au code, même pour une demande courte : «…

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `clean-code-security/references/00-index-clean-code-preuves.md` | Taxonomie des niveaux de preuve [N1] à [N6], primauté du principe KISS sur la sur-abstraction, et règles de qualité logicielle ISO/IEC 25010. | Obligatoire (Toujours actif) |
| `clean-code-security/references/01-architecture-modulaire-kiss-decouplage.md` | Séparation stricte Domaine Métier / Persistance / Interface UI, application pragmatique des principes SOLID, gestion explicite des erreurs typées, nommage expressif et limitation… | Structure, écriture ou refactoring de code métier ou UI |
| `clean-code-security/references/02-securite-applicative-owasp-secrets.md` | Application des contrôles OWASP Top 10 et OWASP ASVS : validation stricte aux frontières, requêtes paramétrées anti-SQLi, échappement anti-XSS, protection CSRF, contrôle d'accès B… | Manipulation d'entrées utilisateur, auth, fichiers ou réseau |
| `clean-code-security/references/03-hygiene-git-nettoyage-scripts-locaux.md` | Propreté du dépôt (absence de fichiers *_old, *_backup, *_v2 ou de code commenté), configuration strict du .gitignore, commits atomiques (Conventional Commits), versionnement SemV… | Création de dépôt, fin de lot ou phase de nettoyage |
| `clean-code-security/references/04-solid-mesure.md` | Les cinq principes SOLID (responsabilité unique, ouvert/fermé, substitution de Liskov, ségrégation des interfaces, inversion des dépendances) expliqués avec exemples avant/après,… | Conception ou revue d'un module métier, d'une interface ou d'une hiérarchie de classes ; avant d'ajouter une abstraction |
| `clean-code-security/references/05-agent-ia-en-production.md` | Compte IA connecté à la production : lecture seule par défaut, écriture temporaire, secrets chiffrés, textes du public marqués non fiables, validation humaine des actions irrévers… | Dès qu'un assistant IA reçoit un accès à une application en production ou pilote un workflow |
| `clean-code-security/references/06-etats-metier-et-precision-numerique.md` | Machines à états finis, transitions interdites, idempotence (#150) ; précision numérique, monnaie sans float binaire, arrondis, unités et fuseaux horaires (#152) | Statuts métier critiques, paiements, facturation, mesures physiques, dates/fuseaux |
| `clean-code-security/references/07-securite-design-et-contrats.md` | Modèle de menaces léger, fail-closed, chaîne de dépendances (#135), préconditions aux frontières, erreurs typées sans catch silencieux (#142) | Conception d'une fonction critique, gestion d'accès, dépendance ou contrat d'erreur |
| `clean-code-security/references/08-ingenierie-ia-prompts-et-evals.md` | Séparation consignes/données, sorties structurées validées, jeu d'eval fixe avant retouche et validité des mesures (#174, #175, #177) | Fonctionnalité LLM/agent, prompt applicatif, évaluation ou benchmark de modèle |
| `clean-code-security/references/09-architecture-graphes-et-resilience.md` | Monolithe modulaire d'abord, graphe de dépendances acyclique (DAG), SWEBOK pragmatique, timeouts, réessais idempotents, circuit breaker et dégradation gracieuse (#129, #136, #139,… | Décision d'architecture, découpage de modules, appels réseau ou tolérance aux pannes |
| `clean-code-security/references/10-ddd-complexite-algo-et-concurrence.md` | Exigences vérifiables (#130, #167), DDD pragmatique (#131, #132), complexité & structures adaptées (#137), concurrence, AbortController et dégradation progressive (#110, #153) | Modélisation métier complexe, goulet d'étranglement algorithmique ou accès concurrents |

## decision-reporting

Rédaction de documents pour un décideur (COMEX, direction, jury décideur, client) où la décision se trouve en 30 secondes — conclusion d'abord (pyramide de Minto, SCQA), titres qui affirment, un message par paragraphe. Modèles prêts à l'emploi (note de synthè…

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `decision-reporting/references/00-structure-pyramide-scqa.md` | Conclusion d'abord, principe de la pyramide (Minto), SCQA, titres qui affirment, un message par paragraphe, fiche lecteur, test des 30 secondes | Toujours, avant d'écrire la première ligne |
| `decision-reporting/references/01-formats-modeles.md` | Modèles prêts à remplir : note de synthèse d'une page, mémo de décision (options, coûts, risques, décision demandée, critère d'arrêt), rapport d'avancement vert / orange / rouge,… | Dès que le format du document est connu |
| `decision-reporting/references/02-chiffres-preuves-graphiques.md` | Statut observé / simulé / supposé, fourchettes plutôt que valeurs uniques, probabilités en mots calibrés, une seule source pour les nombres, graphiques de décision (renvoi à `ux-d… | Dès qu'un chiffre, un coût ou un graphique entre dans le document |
| `decision-reporting/references/03-langage-anti-slop.md` | Liste noire de jargon par public, phrases courtes, verbes d'action, remplissage à supprimer (superlatifs creux, puces sans hiérarchie, conclusions molles), réécritures avant / apr… | Pendant la rédaction et à chaque relecture |
| `decision-reporting/references/04-sorties-recette.md` | Sorties HTML A4, Word et PDF, cohérence avec la présentation (`presentation-html`), recette complète avec statuts, script Playwright de vérification d'impression | Avant de livrer |

## design-excellence-review

Donner un avis critique indépendant en lecture seule sur le design d’une interface, d’un composant ou d’un design system. Pour « est-ce original ? », « critique le rendu sans rien modifier », évaluer la hiérarchie, le caractère et l’utilité sur preuves visuel…

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `design-excellence-review/references/01-grille-excellence-maison.md` | Grille des 8 principes obligatoires, 9 piliers, critères observables, contre-exemples et format du verdict | Toujours, dès l'activation |

## full-project-audit

Audit 360° d'un dépôt logiciel en lecture seule (gouvernance, sécurité, architecture KISS, données/API, UX/WCAG, tests/performance) avec gravité P0–P3, preuves vérifiées et plan de remédiation par lots.

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `full-project-audit/references/00-methodologie-audit-gravite.md` | Gravité P0–P3, règles d'honnêteté, lecture seule, KISS / Table Rase | Toujours (dès l'activation) |
| `full-project-audit/references/01-grille-inspection-multi-domaine.md` | Profils d'audit et contrôles Blocs A à G (dont CHK-UX-01 à 08 et Bloc G) | Toujours (lors de l'inspection) |
| `full-project-audit/references/02-template-rapport-remediation.md` | Format du rapport, correctifs P0/P1, Table Rase et lots de remédiation | Pour rédiger le rapport final |

## legal-compliance

Conformité juridique d'un site ou d'une application en France et dans l'UE — mentions légales (LCEN), politique de confidentialité et registre RGPD, bandeau et gestion des cookies (lignes directrices CNIL), CGU, CGV B2C et B2B (Code de la consommation, Code d…

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `legal-compliance/references/00-cadre-qualification-sources.md` | Qualification du projet (éditeur, public, données, vente), matrice des obligations, sources officielles, niveaux de preuve | Toujours, avant toute rédaction |
| `legal-compliance/references/01-mentions-legales.md` | Contenu obligatoire des mentions légales selon le type d'éditeur, hébergeur, cas du particulier, modèle | Tout site ou application publiée |
| `legal-compliance/references/02-rgpd-confidentialite-cookies.md` | Politique de confidentialité, bases légales, durées, droits, registre, sous-traitants, transferts, violations, cookies et traceurs | Dès qu'une donnée personnelle est collectée ou qu'un traceur non exempté est déposé |
| `legal-compliance/references/03-cgu-cgv.md` | CGU, CGV B2C (information précontractuelle, rétractation, garanties, médiation) et B2B (paiement, pénalités), modèles de plan | Compte utilisateur, contenu publié par des utilisateurs, vente ou abonnement |
| `legal-compliance/references/04-mise-en-oeuvre-verification.md` | Intégration dans le produit (pages, liens, bandeau cookies sans dark pattern, formulaires, tunnel de commande), checklist QA, accessibilité | Au moment d'intégrer les documents et avant la mise en ligne |
| `legal-compliance/references/05-droit-a-l-image.md` | Droit à l'image : autorisation écrite ou modèle « faible friction » avec ses limites, règles pour les mineurs, retrait | Dès que le site publie des photos de personnes reconnaissables |

## maintenance-incident

Référentiel de support post-déploiement, de triage structuré des incidents et retours utilisateurs, de restauration/sauvegarde et de maintenance corrective sans dette. À activer lors d'un incident, d'un bug signalé en production/usage réel ou d'une opération…

Pas de fiche listée dans la table de routage : lire le SKILL.md.

## orchestrateur

Chef de chantier d'un projet multi-tâches. Transforme un brief en cahier des charges court (spec.md), en plan, puis en lots de travail, chacun lié à UN skill de la suite, à un contexte minimal copié et à des critères de réussite vérifiables, avec dépendances…

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `orchestrateur/references/format-spec.md` | Gabarit de `spec.md`, limite de 3 questions, champs « À FOURNIR », exemple | Étape 1, dès qu'il faut écrire ou relire un cahier des charges |
| `orchestrateur/references/format-lot.md` | Gabarit d'un lot, règles de découpage, parallélisme `[P]`, contexte copié, modèle petit ou fort | Étape 3, à chaque création de lot |
| `orchestrateur/references/choix-du-skill.md` | Table de routage livrable vers skill, ordre de décision, cas de conflit ou d'absence | Étape 3, pour remplir le champ `skill` |
| `orchestrateur/references/relais.md` | `BLOQUE.md`, `DEBLOCAGE.md`, compte rendu de lot télégraphique, fiche de décision pour Axel | Étapes 5 à 7, dès qu'un lot bloque ou se termine |
| `orchestrateur/references/compat-opencode.md` | Utilisation avec OpenCode, Claude Code, Spec Kit ; ce qui reste à vérifier au pilote | Quand on lance les lots avec un outil précis |

## oss-governance

Référentiel de gouvernance open source (licences SPDX, compatibilité des dépendances, audit SCA, SECURITY.md et CODEOWNERS) pour maintenir un dépôt sain à 0 €/mois. À activer lors de la création d'un dépôt open source, de l'ajout de dépendances tierces ou d'u…

Pas de fiche listée dans la table de routage : lire le SKILL.md.

## presentation-html

Création de présentations et soutenances en HTML qui impressionnent dès le premier jet — trois registres au choix (sobre, éditorial motion ou spectaculaire, avec titres animés, révélations par masque, profondeur, transitions sans balayage) — structure asserti…

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `presentation-html/references/00-narration-structure.md` | Fiche par public et liste noire de mots, matrice « exigence → diapo », scène phare, structure assertion-preuve, principes de Mayer, chiffres observés / simulés / supposés et sourc… | Toujours, avant d'écrire la première diapo |
| `presentation-html/references/01-direction-artistique-animations.md` | Brief DA, identité tirée du sujet, clichés « slop » interdits, rythme et échelle des compositions, projecteur, étapes et focus, transitions et morphing (FLIP), schémas redessinés,… | Dès qu'on conçoit le visuel ou les animations |
| `presentation-html/references/02-mode-presentateur-regie.md` | Mode présentateur invisible, deuxième écran synchronisé et sécurisé, script par étapes, questions du jury, chrono, équilibre du temps de parole sur toute la séance, script modifié… | Pour une présentation orale, une soutenance, une répétition, ou quand l'équipe doit relire son texte |
| `presentation-html/references/03-technique-verification.md` | Fichier unique hors ligne, licences de polices, sauvegarde avant réécriture, plusieurs decks un seul moteur, valeurs provisoires, `deckAudit()`, script de recette et planche conta… | À chaque modification du fichier et avant de livrer |
| `presentation-html/references/04-mode-motion-design.md` | Question du registre au démarrage (sobre, éditorial motion, spectaculaire), effets des registres animés (`data-split`, `data-mask`, `data-depth`, ambiance, transitions sans balaya… | Au cadrage (la question du registre), puis dès qu'un registre animé est choisi |

## product-spec-docs

Rédiger ou auditer une documentation vivante, aide intégrée, guide métier, procédure de reprise humaine sans IA, dossier de maintenance, contrat documenté ou export hors ligne. Aussi pour spécifications, critères BDD, ADR, README et lots Git. Pour une panne e…

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `product-spec-docs/references/00-index-hierarchie-sources.md` | Règle du 00 — LIRE EN PREMIER, périmètre négatif, hiérarchie des 6 sources de vérité, statuts de décision et lien avec les Gates du Skill 0. | Spécification complète. |
| `product-spec-docs/references/01-personas-user-stories-bdd.md` | Personas ancrés sur des faits terrain (Cooper / NN/g), User Stories (INVEST), parcours utilisateurs et critères d'acceptation Gherkin (nominal, alternatif, erreur). | Lors de la définition des besoins et scénarios utilisateurs. |
| `product-spec-docs/references/02-regles-metier-donnees-edge-cases.md` | Règles métier déterministes (RM-XX avec exemple chiffré + contre-exemple), exigences non fonctionnelles (NFR), Modèle Conceptuel de Données (MCD Mermaid + automates d'états) et ma… | Lors du verrouillage de la logique métier, des données et des cas limites. |
| `product-spec-docs/references/03-adr-changelog-memoire-projet.md` | Carnet de décisions (ADR immuables), Glossaire Métier Unique (Ubiquitous Language), gestion des baselines documentaires, CHANGELOG.md (Keep a Changelog + SemVer) et protocole docs… | Pour la gouvernance long terme et la continuité inter-sessions IA. |
| `product-spec-docs/references/04-lots-atomiques-git-readme.md` | Découpage en Lots Atomiques (1 lot = 1 micro-session IA), Definition of Ready / Done, matrice de traçabilité (US ↔ RM ↔ BDD ↔ LOT ↔ Test), README.md 1-command, labels GitHub et te… | Lors de la préparation du dépôt Git et du plan d'exécution développeur. |
| `product-spec-docs/references/05-documentation-vivante.md` | Profils, manifeste, modèles par public, preuve de couverture et audit. | Documentation humaine ou aide intégrée. |
| `product-spec-docs/references/06-portail-contrats-exports.md` | Recherche française, API, droits, erreur, exports et pilote hors ligne. | Centre d’aide, référence API, catalogue d’erreurs ou portabilité. |
| `product-spec-docs/references/07-reprise-humaine.md` | Vues d’architecture, maintenance, recette sans assistance et mesures. | Passation, diagnostic, diagrammes ou première modification. |

## project-discovery-validation

Référentiel scientifique et méthodologique de cadrage produit, d'analyse de l'existant (GitHub, Reddit, concurrents), de validation/infirmation des fonctionnalités par la science et de construction de Roadmap (Jalon 0 → Jalon 1 → Jalon 2 → Jalon 3 → Jalon 4+)…

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `project-discovery-validation/references/00-index-anti-complaisance.md` | Taxonomie des preuves [N1] à [N6], règles anti-complaisance proportionnelles et index maître. | Toujours obligatoire à l'activation du Skill. |
| `project-discovery-validation/references/01-analyse-existant-terrain.md` | Méthodologie d'exploration GitHub (dépôts, issues), Reddit, forums spécialisés, bricolages utilisateurs et matrice concurrentielle. | Dès le démarrage d'un projet ou l'évaluation d'une fonctionnalité majeure. |
| `project-discovery-validation/references/02-sens-features-validation-scientifique.md` | JTBD (3 dimensions), modèle de Kano (5 catégories), SDT, Sweller/Cowan, Popper, score RICE, registre des risques/RGPD, North Star Metric et Lean Business Case. | Pour chaque fonctionnalité ou sous-ensemble fonctionnel proposé. |
| `project-discovery-validation/references/03-construction-roadmap.md` | Découpage en 5 jalons (Jalon 0 → Jalon 4+), portes de passage (Gates 0 à 4), découverte continue (Continuous Discovery) et articulation Kano + RICE + MoSCoW. | Dès la structuration globale d'un projet ou la planification de versions. |
| `project-discovery-validation/references/04-protocole-recherche-scientifique.md` | Hiérarchie de fiabilité des sources, protocole en 4 étapes inspiré de PRISMA, bases gratuites (Google Scholar, PubMed, Semantic Scholar) et règles anti-hallucination. | Dès qu'on évalue la validité psychologique, ergonomique ou comportementale d'une idée. |
| `project-discovery-validation/references/05-arbitrage-technique-stack-couts.md` | Local-First vs Cloud, coût total (TCO à 0 €/mois), dépendances externes, portabilité des données, hébergements statiques/edge gratuits (Netlify, Vercel, Cloudflare Pages, GitHub P… | Lors du choix de la stack ou de l'évaluation de faisabilité technique. |
| `project-discovery-validation/references/06-validation-terrain-prototypes-html.md` | Protocole de maquettes HTML interactives réalistes avec module « Bug ou idée ? » embarqué et tests utilisateurs (Nielsen segmenté + The Mom Test). | Avant de passer au développement complet (Gate 2). |
| `project-discovery-validation/references/07-anti-patterns-produit-et-cas.md` | Catalogue des 8 anti-patterns produit, 3 études de cas Avant/Après, prompt maître et protocole de benchmark (Avec vs Sans Skill 0). | Lors de tout arbitrage de périmètre MVP ou revue d'idées. |
| `project-discovery-validation/references/08-recherche-utilisateur-et-mesure-valeur.md` | Hiérarchie stricte des preuves UX (terrain vs simulation IA), protocole test d'utilisabilité léger, Service Blueprint minimal et boucle de valeur post-lancement RGPD (#77, #122). | Avant/après lancement, préparation de tests avec de vraies personnes ou mesure de valeur produit. |

## qa-perf-observability

Tester, mesurer et optimiser un projet avant livraison : tests unitaires et E2E, non-régression, vitesse de chargement (Core Web Vitals), sobriété numérique et écoconception, journaux sans donnée personnelle. À charger pour « ma page est lente », « ajoute des…

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `qa-perf-observability/references/00-index-pyramide-tests-preuves.md` | Taxonomie des preuves [N1]–[N6], Pyramide des tests (Mike Cohn) et stratégie de validation proportionnelle | Toujours obligatoire dès l'activation du skill |
| `qa-perf-observability/references/01-tests-e2e-accessibles-recette.md` | Rédaction de tests E2E résilients (Playwright / Testing Library : ciblage par rôles ARIA getByRole / getByLabel plutôt que sélecteurs CSS/XPath fragiles), tests automatisés d'acce… | Dès qu'on écrit ou exécute des tests fonctionnels ou E2E |
| `qa-perf-observability/references/02-performance-cwv-sobriete-rgesn.md` | Optimisation Core Web Vitals (LCP <= 2.5s, INP <= 200ms, CLS <= 0.1 au 75e percentile), budgets JS/CSS/images (WebP/AVIF, WOFF2), élimination des requêtes N+1, résilience offline… | Dès qu'on optimise les temps de chargement, la consommation mémoire/réseau ou l'éco-conception |
| `qa-perf-observability/references/03-observabilite-logs-sans-pii.md` | Journalisation structurée JSON, niveaux de logs (INFO, WARN, ERROR), masquage strict des données personnelles (Zero PII RGPD), identifiant de corrélation (request_id) et indicateu… | Dès qu'on instrumente une application ou qu'on prépare la mise en production |
| `qa-perf-observability/references/04-tests-proprietes-et-contrats.md` | Tests par propriétés/invariants, mutation ciblée contre assertions factices (#134), quatre signaux utiles et corrélation request_id sans PII (#143) | Tests de calculs critiques/parseurs/automates, revue de qualité de tests ou télémétrie minimale |

## release-deployment

Référentiel de mise en version (SemVer 2.0.0), de builds reproductibles, de publication de releases et de déploiement à 0 €/mois (Netlify, Vercel, Cloudflare Pages, GitHub Pages, GitHub Actions) avec plan de rollback. À activer lors de la préparation d'une ve…

Pas de fiche listée dans la table de routage : lire le SKILL.md.

## seo-geo

Audit et mise en œuvre du SEO technique (HTML sémantique, indexation, canonical, hreflang, sitemap.xml, robots.txt, Schema.org JSON-LD, Open Graph) et du GEO honnête (gouvernance des crawlers IA, contenu structuré citable, statut [N6] de llms.txt), sans bulls…

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `seo-geo/references/00-cadre-et-limites-preuves.md` | Qualification du site, paliers d'intervention, séparation `[N3]`/`[N4]` vs `[N6]` et interdiction des promesses SEO/GEO | Toujours, avant un audit ou une conception complète |
| `seo-geo/references/01-socle-technique-indexation.md` | Rendu HTML/SSR indexable, hiérarchie Hn, `<title>`, meta, Open Graph, `canonical`, `hreflang`, statuts HTTP, `robots.txt`, `sitemap.xml` | Création ou audit des pages publiques et de l'indexation |
| `seo-geo/references/02-donnees-structurees-schema.md` | Balisage `Schema.org` en JSON-LD (`Person`, `WebSite`, `SoftwareApplication`, `Article`, `BreadcrumbList`) et règle de véracité 1:1 | Dès qu'on veut décrire explicitement les entités d'une page |
| `seo-geo/references/03-geo-citabilite-et-crawlers-ia.md` | Politique bots IA (recherche vs entraînement) dans `robots.txt`, structure citable, entités `sameAs`, statut `[N6]` de `llms.txt` | Quand l'utilisateur demande visibilité IA / GEO / ChatGPT / Perplexity / Claude |
| `seo-geo/references/04-audit-recette-et-anti-slop.md` | Liste noire anti-slop SEO (pages satellites, stuffing, cloaking, faux avis) et protocole de recette exécutable avec preuves | En fin de chantier ou lors d'un audit d'un site existant |

## synthetic-data

Règles et recettes pour créer des fausses données cohérentes, sans aucune vraie personne — démos, captures d'écran, tests, formation, présentations et jeux d'évaluation d'une IA. Distributions plausibles (montants log-normaux, saisonnalité, calendrier françai…

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `synthetic-data/references/01-principes-coherence-reproductibilite.md` | Plausibilité (lois log-normale, Poisson, Zipf, saisonnalité, jours de semaine, heures ouvrées, calendrier français), cohérence interne (invariants), graine et reproductibilité, vo… | Toujours, avant de générer la première ligne |
| `synthetic-data/references/02-identite-vie-privee.md` | Aucune vraie personne, pseudonymiser n'est pas anonymiser (RGPD considérant 26, avis 05/2014), réidentification, valeurs de test publiées ou volontairement invalides (IBAN, cartes… | Toujours ; obligatoire dès qu'on part de données réelles ou qu'on génère des identités |
| `synthetic-data/references/03-outils-validation.md` | Faker `fr_FR`, Mimesis, génération maison sans dépendance, synthèse depuis des données réelles (SDV) et ses risques, JSON Schema, tests d'invariants et tests par propriétés | Au choix de l'outil, puis avant de livrer le jeu |
| `synthetic-data/references/04-recettes-domaines.md` | Recettes complètes : foyers et budget, commerce (clients, commandes, lignes, retours, stocks), ventes de magasin en séries temporelles avec ruptures, utilisateurs et comptes SaaS | Dès que le domaine correspond à une recette |
| `synthetic-data/references/05-jeu-evaluation-ia.md` | Jeu de questions étiqueté pour évaluer un assistant IA : couverture, réponses attendues figées avant la mesure, versions, fuites, notation | Pour construire ou auditer un jeu d'évaluation |

## ux-art-direction

Définir une identité visuelle, une charte graphique, des pistes de design, une palette, la typographie ou des planches d’ambiance. Aider à donner du caractère à un site trop générique ou à créer une page sans charte avec ux-ui-design. Conserver la charte vali…

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `ux-art-direction/references/06-direction-artistique-logos-refs.md` | Ce qui fait une DA premium, lumière et élévation, bordures, ombres, typographie, logos, archétypes produits et matrice de brief | Identité visuelle, charte graphique, refonte esthétique, brief visuel |
| `ux-art-direction/references/07-monde-visuel-et-planches.md` | Monde visuel avant le brief, planches d'ambiance obligatoires (`docs/da/planches.html`), créativité sans copie ([MB-01], [ORI-01]), outil `scripts/tirage_direction.mjs` | Nouvelle DA, refonte graphique majeure, sortir d'un rendu générique |
| `ux-art-direction/references/08-composition-matiere-et-critique-visuelle.md` | Six grammaires de composition hors squelette IA (`S28`), matière maîtrisée vs platitude stérile (`S29`), vrai objet en ouverture, 3 tests visuels éliminatoires sur captures | Toute vitrine, planche DA (`planches.html`) ou revue visuelle sur captures `1440`/`375` |
| `ux-art-direction/references/09-sens-des-couleurs.md` | Associations culturelles par famille chromatique (bordeaux, rouge signal, ocre, indigo, vert…), niveaux de preuve honnêtes et protocole de test en 4 étapes | Question sur le sens ou l'effet d'une couleur, choix de teinte identitaire ou hésitation sur une palette |
| `ux-art-direction/references/10-repertoire-styles-et-da.md` | Répertoire approfondi des 6 directions artistiques majeures (Liquid Glass Apple, Liquid Design / Metaballs, Néo-Brutalisme Gumroad, Style Suisse Müller-Brockmann, Industriel Diete… | Nommer une DA précise dès le brief, comparer plusieurs esthétiques ou appliquer un style cohérent de bout en bout |
| `ux-art-direction/references/11-illustrations-objets-et-metaphores.md` | Illustrations d'objets (silhouette 48 px, registre adulte vs enfantin, planche côte à côte) et règle « métaphore fidèle » (codes d'un terminal ou objet connu avant la charte du si… | Illustrations, autocollants, badges dessinés, terminal factice ou écran imitant un objet réel |
| `ux-art-direction/references/12-grammaires-lumiere-matieres-et-generatif.md` | Grammaires graphiques (#59, #73, #113), matières optiques verre dépoli/Acrylic/Mica (#58), direction photo/lumière (#117) et design génératif borné (#116) | Explorer d'autres styles, appliquer un effet verre sûr, cadrer des médias ou coder un visuel procédural |

## ux-component-library

Guider le choix de composants UI, comparer une version simple et une version expressive en situation, constituer une sélection cohérente ou intégrer un composant réutilisable. Pour « quels composants iraient sur mon site ? », « montre ce bloc en contexte », «…

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `ux-component-library/references/01-capture-vers-composant.md` | Lire une capture ou une vidéo, décomposer l'effet, le nommer, écrire sa fiche, limites juridiques de la reproduction | Mode B ou C, dès qu'une capture, une vidéo ou une URL d'exemple est fournie |
| `ux-component-library/references/02-format-et-recette.md` | Format d'une fiche et d'une démo, conventions de code, matrice de tests, modèle de prompt, filtre anti-slop | Mode C, et pour vérifier un composant réalisé en mode B ou D |
| `ux-component-library/references/03-lexique-effets.md` | Noms français et anglais des effets courants, mots-clés de recherche, pièges de confusion | Pour nommer un effet, en mode A, B, C ou D |
| `ux-component-library/references/04-refonte-et-adaptation-composant.md` | Auditer un composant existant ou issu d'un autre skill/kit, garder le contrat d'API, supprimer le slop, rebrancher aux jetons du projet | Mode D : refonte d'un composant existant ou adaptation depuis un autre skill/kit |
| `ux-component-library/references/05-choisir-par-usage.md` | Besoin → geste → composant, limites et version mobile | Choisir sans connaître le nom, explorer une alternative ou éviter un doublon |
| `ux-component-library/references/06-repertoire-de-compositions.md` | Navigation, édition, comparaison, configuration, coordination, fins de page. Du plus simple au plus expressif | Mode E, recherche de diversité, de blocs originaux ou de variantes d’un même besoin |
| `ux-component-library/references/07-demonstration-en-contexte.md` | Scénarios interactifs, alternatives, contrat du composant et preuves | Démontrer une interaction, combiner des composants, documenter ou évaluer une nouvelle fiche |
| `ux-component-library/references/08-qualite-et-standard-fiches.md` | Cadre qualité 12 critères CQF (#181) et standard universel de fiche CDS (#186) | Auditer la qualité d'un composant ou normaliser une nouvelle fiche catalogue/design system |

## ux-dataviz-admin

Créer ou revoir un dashboard, graphique, tableau de données dense ou back-office. Pour « dashboard des ventes », « comment comparer ces séries ? », choix d’échelle, indicateurs, filtrage et performance perçue des vues de données. Le stockage de ces données re…

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `ux-dataviz-admin/references/09-admin-dataviz-performance-scroll.md` | Grammaire des graphiques (Cleveland & McGill), back-office et dashboards, limitation du scroll, Core Web Vitals, chargement progressif | Graphique, dashboard, tableau de données, back-office, performance perçue |
| `ux-dataviz-admin/references/10-graphiques-decisionnels.md` | Quatre recettes SVG générées depuis les données : cascade, barres de fourchette bas–central–haut, droite de sensibilité avec point de bascule calculé, série datée avec rupture d'a… | Graphique qui aide à décider (coût, options, incertitude, seuil), dans un tableau de bord ou une présentation |
| `ux-dataviz-admin/references/11-mesures-kpi-et-qualite-donnees.md` | Échelles statistiques ([STAT-01..03]), contrats KPI liés à une décision et garde-fou ([KPI-01..03]), six dimensions de qualité des données | Choix des KPI d'un dashboard, agrégations statistiques, contrôle qualité avant affichage |
| `ux-dataviz-admin/references/12-guide-question-graphique.md` | Arbre question métier → graphique → composant (`kpi-tile`, `bullet-chart`, `bar-chart`, `line-chart`, `sankey-diagram`, `progress-rings`, `status-history`, `what-if-slider`, `data… | Choix de visualisation pour un tableau de bord ou une donnée métier |
| `ux-dataviz-admin/references/13-causalite-incertitude-et-bi.md` | Couche sémantique unique, grain explicite (#158), causalité vs corrélation et biais de sélection (#164), communication de l'incertitude et effectif n (#168) | Définition de métriques BI, analyse comparative ou narration d'un tableau de bord décisionnel |
| `ux-dataviz-admin/references/14-series-temporelles-optimisation-et-risques.md` | Séries temporelles & prévisions (#162), optimisation sous contraintes (#163), risques sans fausse précision (#166) et assurance analytique (#165) | Prévisions, simulateur budgétaire/planning, analyse de risques ou comparatif de scénarios |

## ux-feedback-module

Ajouter, corriger ou auditer le module de signalement contextuel « Bug ou idée ? » pour testeurs avec sélection de zone, diagnostic, capture optionnelle et export. Les messages d’erreur d’un formulaire et les incidents de production suivent leurs propres parc…

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `ux-feedback-module/references/08-bug-ou-idee-feedback-contextuel.md` | Fondements, spécification minimisée (`PRIV-FEEDBACK`), filtrage allowlist, opt-in diagnostics, matrice QA (18 tests) et prompt | À chaque ajout, modification ou audit du module |

## ux-forms-navigation

Concevoir ou corriger un formulaire, une inscription, une modale, les erreurs de saisie, une liste, un kanban ou la navigation. Pour « pénible sur mobile », « le clavier masque le bouton », « on se perd dans les menus ». Couvre le parcours et les interactions…

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `ux-forms-navigation/references/05-desktop-et-mobile-une-main.md` | Zone du pouce, cibles tactiles, navigation basse sur mobile ; densité, raccourcis clavier et focus sur desktop | Dès que l'écran doit fonctionner sur mobile, desktop ou les deux |
| `ux-forms-navigation/references/10-navigation-listes-kanban-statuts.md` | Sidebar ou topbar, éviter les écrans dans les écrans, listes et kanban accessibles, statuts triple-codés, interfaces pour non-informaticiens | Navigation d'application, vues de gestion, listes, tableaux, statuts |
| `ux-forms-navigation/references/11-formulaires-modales-espace.md` | Modales stables, matrice de choix des champs, validation « tôt pour récompenser, tard pour punir », navigations hybrides, zone utile | Formulaire, assistant multi-étapes, modale, tiroir, écran dense |
| `ux-forms-navigation/references/12-guide-choix-navigation.md` | Arbre de décision entre sidebar, topbar, barre basse mobile, onglets, contrôle segmenté, fil d'Ariane, palette de commandes et stepper ; contre-exemples et composants | Choix d'architecture de navigation ou doute entre deux patrons de bascule/parcours |
| `ux-forms-navigation/references/13-architecture-info-wayfinding-et-voix.md` | Architecture de l'information (#103, #106), wayfinding (#118), cohérence systémique & Dieter Rams (#104, #105) et UX Writing (#74, #108) | Menus profonds, recherche, repères de navigation multi-écrans ou rédaction des libellés/erreurs |

## ux-fundamentals-audit

Auditer les fondamentaux d’une interface ou d’un parcours de bout en bout, en lecture seule. Pour « vérifie les indispensables », « audit UX complet », « on se perd entre les écrans », contrôler ensemble sécurité d’action, accessibilité, divulgation progressi…

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `ux-fundamentals-audit/references/01-parcours-et-preuves.md` | Contrôles F01 à F10, essais contradictoires, gravité et preuves | Toute vérification des fondamentaux |

## ux-motion-design

Nommer, concevoir, régler ou auditer les animations d’interface et de présentation. Pour « la page se construit », « comment s’appelle cet effet de rebond ? », « ralentis cette transition », « anime le titre », « fluidifie le scroll », chorégraphie de lanceme…

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `ux-motion-design/references/01-principes-systeme-choregraphie.md` | Les 3 profils (Sobre / Équilibré / Expressif), 16 notions techniques, 10 paramètres du Motion Design System, 6 technologies comparées, courbes et chorégraphie | Toujours, avant le premier effet : choisir le profil et poser les 10 paramètres |
| `ux-motion-design/references/02-techniques-recettes.md` | Recettes sans dépendance : typographie cinétique, masques, tracés SVG, morphing (`view-transition-name` transitoire), FLIP, scènes épinglées, reflet sur bouton, autocollant décoll… | Au moment de réaliser un effet |
| `ux-motion-design/references/03-accessibilite-performance-recette.md` | Mouvement réduit (`*, *::before, *::after, ::backdrop`), troubles vestibulaires, WCAG 2.2/2.3, 3D vs 2D, recette scènes/tactile (`scripts/verif/`) | Avant de livrer, et pour auditer des animations existantes |
| `ux-motion-design/references/04-principes-animation-cinema-et-espace.md` | Transposition des 12 principes d'animation (#115), raccords cinématographiques (#114), profondeur et confort spatial (#107) et séquences motion (#55) | Chorégraphie expressive, transition spatiale entre vues ou présentation animée |
| `ux-motion-design/references/05-moteurs-interpolation-et-selection-outils.md` | Moteur hybride WAAPI/rAF, continuité de vélocité à l'interruption (Hermite), séparation steps/actions, scope et matrice de 14 outils (#229) | Choix entre natif, Motion/Anime, Canvas/Konva/Two, Lottie/3D/vidéo ou mouvement interrompu |

## ux-ui-design

Créer, refaire, implémenter ou auditer un écran web, mobile ou desktop. Pour « fais une landing page », « refais cet écran », « ça fait IA », « plus audacieux », une revue d’accessibilité ou un problème de mise en page. Pilote la page et la qualité du rendu.…

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `ux-ui-design/references/00B-registre-central-regles.md` | Source unique de vérité, matrice des 6 niveaux de preuve ([N1] à [N6]), mécanismes d'arbitrage et résolution formelle des contradictions. | Conflit de règles, revue formelle ou niveau de preuve à justifier |
| `ux-ui-design/references/01-fondamentaux-cognitifs.md` | Psychologie cognitive appliquée : Lois de Fitts, Hick-Hyman, Cowan (4±1), Jakob, Tesler, Gestalt, Effet Doherty. | Charge cognitive, choix ou cible difficile |
| `ux-ui-design/references/02-architecture-info-divulgation.md` | Divulgation progressive (3 niveaux), patterns de balayage visuel (F, Z, Layer-cake), microcopy fonctionnelle, hiérarchie par le vide (Spacers 8pt). | Architecture ou hiérarchie à revoir |
| `ux-ui-design/references/03-onboarding-icones-feedback.md` | Minimisation du Time-to-First-Value (TTFV), Empty States constructifs, grammaire d'icônes, pattern Toast avec Undo, états de chargement (Skeleton UI vs Spinners). | Dès qu'il y a un parcours utilisateur, des formulaires ou des actions CRUD |
| `ux-ui-design/references/04-accessibilite-typo-couleurs-motion.md` | Conformité WCAG 2.2 (AA/AAA), échelles typographiques fluides, palettes perceptuelles OKLCH, animations à valeur informative & gestion de prefers-reduced-motion. | Dès qu'on définit ou audite le Design System, les variables CSS ou l'accessibilité |
| `ux-ui-design/references/07-anti-patterns-et-anti-slop.md` | Liste noire des anti-patterns d'interfaces IA, règles strictes d'éradication du slop visuel/structurel/textuel/code, grille et prompt d'audit pré-livraison. | Diagnostic de motifs génériques ou de surcharge |
| `ux-ui-design/references/12-coga-humain-ia-ethique-i18n.md` | Recommandations cognitives W3C COGA, guidage des interactions Humain-IA, prévention des Dark Patterns, internationalisation (LTR/RTL) & gestion de l'état déconnecté. | Interfaces intégrant de l'IA, applications internationales ou public spécifique |
| `ux-ui-design/references/13-conventions-icones-visionneuse.md` | Table de conventions d'icônes à fixer en début de projet (quand une icône seule est acceptable), modèle de visionneuse photo accessible | Dès qu'un écran utilise des actions en icône ou affiche des photos en grand |
| `ux-ui-design/references/14-largeur-et-mise-en-page.md` | Usage de la largeur d'écran : part de largeur, marges et colonnes attendues à 1280, 1440, 1920 px par type de page, colonne de lecture 45–75 caractères, quand un conteneur étroit… | Toute page web ou écran desktop, avant de fixer la grille ; dès qu'un contenu est « au centre » avec du vide autour |
| `ux-ui-design/references/15-signatures-slop-detectables.md` | Catalogue S1–S33 des signatures d'interface générée par IA (dont squelette `S28`, platitude stérile `S29` et mot coupé en titre `S30`) : pourquoi ça se voit, quoi faire à la place… | Audit « ça fait IA » ou vérification d’un signal sur le rendu |
| `ux-ui-design/references/16-brief-et-gabarits.md` | Brief de direction en 5 lignes à remplir avant de coder, quatre modes de surface (`persuader`, `opérer`, `lire`, `exposer`), gabarits HTML/CSS prêts à l'emploi | Nouvelle page ou nouvel écran à produire vite ; refonte d'une page qui fait « générée » |
| `ux-ui-design/references/17-audit-code-et-plans.md` | Audit du code d'une interface : méthode (système de design d'abord, détecteur puis jugement puis contre-vérification, « déjà bon » valable), format des plans de correction exécuta… | Audit « ça fait IA » d'un dépôt existant, revue de code front avant livraison, corrections à déléguer |
| `ux-ui-design/references/18-socle-excellence-et-actions.md` | Socle positif d'excellence ([EXC-01] : 8 principes Apple transposés, 9 piliers, ISO 9241-210) et quatre commandes d'action (`plus audacieux`, `plus calme`, `épurer`, `finition`) | Viser l'excellence au-delà de l'anti-slop ; demande d'ajustement (« plus audacieux », « épurer », « finition ») |
| `ux-ui-design/references/19-profils-sectoriels-socle.md` | Architecture 4 couches, packs sectoriels pilotes (santé/finance #84, sport/IoT #85) et approfondissement autonome hors pack + pont multi-disciplines | Dès qu'un produit touche un secteur spécifique, un outil métier complexe ou un projet neuf (Palier 3) |
| `ux-ui-design/references/20-perception-gestalt-typo-latence.md` | Lois de Gestalt (proximité avant bordures, similitude, continuité), typographie cognitive (`55–75ch`, `tabular-nums`) et seuils de latence de Nielsen (`<= 100 ms`, `1 s`, `10 s`) | Travail fin sur le groupement visuel, la lecture longue, les chiffres ou les états d'attente |
| `ux-ui-design/references/21-semiotique-et-affordances.md` | Triade sémiotique (icône, indice, symbole), affordances perçues, grammaire de signes unique et divulgation progressive en 3 étages | Dès qu'un écran mêle icônes, états, étiquettes et actions, ou risque la surcharge dès le 1er niveau |
| `ux-ui-design/references/22-composer-par-le-geste.md` | Pistes de design par métier, variantes structurelles et tests de singularité | Page interchangeable, recherche d’idées, nouvelle composition sans charte |
| `ux-ui-design/references/23-confiance-calibree-et-credibilite.md` | Confiance calibrée (Lee & See 2004), provenance/fraîcheur/incertitude, limites explicites, zéro preuve sociale factice et friction graduée (#109) | Aide à la décision, fonction IA, scores, données sensibles ou parcours d'engagement |
| `ux-ui-design/references/24-facteurs-humains-ergonomie-et-inclusion.md` | Ergonomie prolongée (#90), slips vs mistakes (#96), conception universelle (#120), plaisir sans manipulation (#71, #91) et retour sensoriel opt-in (#95) | Usage long, prévention d'erreurs critiques, inclusion élargie ou réglage du design émotionnel |

## Compléments externes (facultatifs)

Skills tiers qui complètent la suite sur des points précis. Ils ne font pas partie de la suite, ne sont pas vérifiés par elle et peuvent changer : les proposer seulement si la tâche le justifie, et laisser l'utilisateur décider de les installer.

| Complément | Apport | Quand le proposer | Installation |
| --- | --- | --- | --- |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | Animation d'interface : courbes, durées, entrées et sorties, revue des animations | Travail fin sur le mouvement, en plus de `ux-ui-design` et `ux-art-direction` | `npx skills add emilkowalski/skills` |
| [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | Goût visuel pour les pages marketing : mises en page de hero, un ou deux moments forts par page | Site vitrine ou landing page, en plus de `ux-art-direction` | `npx skills add https://github.com/Leonxlnx/taste-skill --skill design-taste-frontend` |
| [Vercel Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines) | Liste de contrôle d'interface web : interactions, animation, mise en page, contenu | Revue finale d'une interface web | Lire le README du dépôt |
