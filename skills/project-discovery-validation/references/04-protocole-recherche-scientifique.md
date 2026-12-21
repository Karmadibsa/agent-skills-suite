# 04 — Protocole de Recherche Scientifique & Revue de Littérature

Statut : Référentiel Discovery & Roadmap V2.0 · Skill : project-discovery-validation

## 1. Objectif : Ancrer les Décisions Produit dans la Science (Evidence-Based Practice)

Ne pas décider sur la seule intuition ou la mode. La psychologie cognitive, l'économie comportementale, l'ergonomie (IHM) et les sciences de l'éducation donnent des résultats utiles pour repérer les risques avant de coder. Ce sont des résultats obtenus dans un contexte : ils orientent, ils ne prouvent pas que la fonctionnalité marchera dans le projet.

### Fondements Méthodologiques

- Evidence-Based Management (Pfeffer & Sutton, 2006) : Pratique managériale et décisionnelle qui substitue aux préjugés et aux conventions des preuves formelles tirées de la recherche systématique et de données probantes.

- Idée reprise de GRADE (médecine) : donner un niveau de confiance à chaque source. La hiérarchie ci-dessous est propre à la suite, ce n'est pas GRADE.

## 2. Hiérarchie de Fiabilité des Sources

Le tableau suivant établit la classification théorique et opérationnelle des sources documentaires, de la preuve la plus robuste au simple signal qualitatif.

| Rang | Type de Source | Description & Exemples Académiques / Techniques | Valeur Décisionnelle | Statut |
| --- | --- | --- | --- | --- |
| 1 | Méta-analyses & Revues Systématiques | Synthèses quantitatives et qualitatives d'études contrôlées publiées dans des revues à comité de lecture (Psychological Bulletin, ACM Transactions on Computer-Human Interaction). | Preuve la plus forte pour cadrer. | [N2] |
| 2 | Études Expérimentales Contrôlées | Essais contrôlés randomisés (RCT) et études de laboratoire validées par les pairs (ACM CHI, UIST, Journal of Experimental Psychology). | Fiabilité élevée. Validation des mécanismes d'interaction complexes. | [N2] |
| 3 | Normes Officiellement Reconnues | Normes et référentiels reconnus (W3C WCAG 2.2, ISO 9241, OWASP Top 10). | Référence normative. Obligatoire seulement si une loi ou un contrat l'impose. | [N1] / [N4] |
| 4 | Études Empiriques Terrain à Grande Échelle | Rapports d'instituts de recherche UX et audits à grande échelle (Nielsen Norman Group, Baymard Institute, audits d'accessibilité multi-sites). | Recommandation empirique métier. Directives d'implémentation UX. | [N3] |
| 5 | Publications Informelles & Billets d'Opinion | Articles de blog, publications sur réseaux sociaux, retours d'expérience non contrôlés, avis d'experts non sourcés. | Piste ou hypothèse à tester. Ne prouve rien à elle seule. | [N5] / [N6] |

## 3. Cartographie des Disciplines Scientifiques par Domaine Produit

Afin d'éviter la projection de concepts inadaptés, l'analyse scientifique doit mobiliser les cadres théoriques correspondant au domaine fonctionnel de l'application.

### 3.1. Apprentissage, Révision & Pédagogie (EdTech)

- Mémorisation Espacée (Spaced Repetition) : Modélisation des courbes d'oubli (Ebbinghaus, Cepeda et al.) pour optimiser les intervalles de rappel automatique dans les algorithmes d'apprentissage.

- Effet de Test (Testing Effect) : Priorisation de l'évaluation formative récurrente sur la simple relecture passive (Roediger & Karpicke).

- Théorie de la Charge Cognitive : Maintien de la charge extrinsèque au niveau le plus bas pour focaliser l'attention sur la charge germane (Sweller).

- Guidage Dégressif (Faded Guidance) : Réduction progressive des étayages et aides visuelles à mesure que l'utilisateur gagne en expertise (Renkl).

### 3.2. Sport, Santé & Changement de Comportement (Behavioral Health)

- Théorie de l'Autodétermination (Self-Determination Theory) : Soutien permanent des trois besoins psychologiques fondamentaux : autonomie, compétence et affiliation sociale (Deci & Ryan).

- Intentions d'Implémentation : Structuration des actions de l'utilisateur sous la forme conditionnelle « Si [situation X], alors je ferai [action Y] » pour augmenter le taux de passage à l'acte (Gollwitzer).

- Sentiment d'Auto-efficacité : Renforcement des croyances de l'utilisateur dans sa capacité à accomplir la tâche par la maîtrise progressive (Bandura).

- Gestion des Risques d'Épuisement Comportemental : Évitement des mécanismes punitifs ou de rupture de chaînes d'assiduité (streaks rigides) susceptibles de provoquer un abandon total suite à un échec ponctuel (What-the-Hell Effect).

### 3.3. Finance Personnelle, Budget & Prise de Décision (FinTech)

- Comptabilité Mentale (Mental Accounting) : Prise en compte de la manière dont les utilisateurs séparent et catégorisent leurs ressources financières (Thaler).

- Aversion à la Perte & Théorie des Perspectives : Évaluation de l'impact asymétrique des gains et des pertes sur les choix d'investissement et de dépense (Kahneman & Tversky).

- Architecture de Choix & Options par Défaut : Implémentation d'aménagements environnementaux (Nudges) respectant la liberté de choix tout en orientant vers les décisions financières les plus favorables (Thaler & Sunstein).

### 3.4. Productivité, Outils Métiers & Systèmes complexes (SaaS / entreprise)

- Loi de Fitts : Optimisation de la taille et de la distance des zones d'interaction cibles pour accélérer l'exécution des commandes.

- Empan de Mémoire de Travail (Cowan) : Structuration des éléments d'information simultanés en unités distinctes respectant la limite de la mémoire à court terme (4 ± 1 éléments).

- Seuil de Doherty : Maintien des temps de réponse système sous la barre des 400 ms pour préserver l'état de concentration ininterrompu.

- Loi de Tesler (Conservation de la Complexité) : Gestion du déplacement de la complexité incontournable du système vers l'interface ou le code d'arrière-plan.

- Perception Graphique (Cleveland & McGill) : Choix des encodages visuels les plus précis (ex. alignement sur échelle commune vs surface/couleur) pour la visualisation de données.

### 3.5. Jeux, Interfaces Interactives & Immersion (Gaming / Real-time)

- Théorie du Flow : Maintien d'un équilibre dynamique permanent entre le niveau de défi proposé et le niveau de compétence de l'utilisateur (Csikszentmihalyi).

- Boucle d'Interaction & Visibilité de l'État : Application des principes fondamentaux du design centré utilisateur : retour d'information immédiat, visibilité des états du système et cartes mentales claires (Norman).

## 4. Protocole Anti-Hallucination Bibliographique (Intégrité Académique)

Règles pour toute référence citée :

### 4.1. Interdiction d'Invention

Ne jamais inventer ni compléter de mémoire un nom d'auteur, une année, un titre, une revue ou un DOI. Aucune référence fictive ou approximative.

### 4.2. Protocole Méthodologique en 4 Étapes (Inspiré de PRISMA)

Pour une recherche approfondie, suivre 4 étapes inspirées de PRISMA (*Preferred Reporting Items for Systematic reviews and Meta-Analyses*) :

- Étape 1 : Identification — Formulation explicite de la question de recherche et établissement d'une liste de mots-clés ciblés, combinés via des opérateurs booléens, tant en français qu'en anglais (ex. « cognitive load » AND « user interface »).

- Étape 2 : Sélection (Screening) — Application stricte des critères d'inclusion (revues systématiques, essais contrôlés, normes officielles WCAG/ISO, études empiriques fondatrices) et d'exclusion (billets d'humeur, contenu promotionnel, articles non sourcés ou méthodologiquement faussés).

- Étape 3 : Extraction — Relevé rigoureux des métadonnées clés : cadre et contexte expérimental, taille et caractéristiques de l'échantillon d'étude, variables et résultats quantitatifs/qualitatifs mesurés, ainsi que les limites explicites formulées par les auteurs.

- Étape 4 : Synthèse & Transposition — Établissement d'une frontière nette entre les faits formellement démontrés par l'étude et les extrapolations ergonomiques/fonctionnelles proposées pour le projet.

### 4.3. Bases Documentaires & Sources Référentes Accessibles

La vérification et l'extraction des données doivent s'appuyer prioritairement sur les bases documentaires et plateformes suivantes :

- Google Scholar & Semantic Scholar : Moteurs de recherche scientifiques ouverts pour la localisation d'articles et la consultation des citations.

- PubMed : Base de données biomédicale et de sciences cognitives/comportementales en libre accès.

- ACM Digital Library : Consultation des résumés (abstracts) et actes de conférences de référence en Human-Computer Interaction (CHI, UIST).

- Normes et standards officiels (W3C / ISO) : Directives WCAG 2.2 et normes d'ergonomie des logiciels (ISO 9241).

- Instituts d'Études UX Terrain (Nielsen Norman Group, Baymard Institute) : Rapports d'usabilité et recherches empiriques à grande échelle sur l'expérience utilisateur.

### 4.4. Traitement de l'incertitude

Sans accès à la source en direct pour vérifier une référence :

- ne pas produire une citation plausible ;
- écrire : « À vérifier dans la littérature académique : [Concept théorique / Auteur présumé] ».

### 4.5. Séparer le fait de l'application

- **Résultat établi** : ce qui a été mesuré, dans le périmètre de l'étude.
- **Application au projet** : ce qu'on en déduit pour le produit ; cela reste une hypothèse à tester avec des utilisateurs.

## 5. Grille de Validation QA (Quality Assurance)

Avant de valider un cadrage scientifique, vérifier :

- 1. Vérification de la Hiérarchie des Preuves : Les choix critiques d'architecture ou d'expérience reposent-ils sur des sources de niveau [N1] à [N3] ?

- 2. Traçabilité des Assertions Comportementales : Chaque affirmation sur la psychologie ou le comportement de l'utilisateur est-elle appuyée par une référence explicite ?

- 3. Pertinence Disciplinaire : Les cadres théoriques invoqués correspondent-ils exactement au domaine métier de l'application ?

- 4. Absence d'Hallucination Bibliographique : L'intégralité des références (Auteurs, Année) a-t-elle été vérifiée ou correctement étiquetée en tant qu'hypothèse à vérifier ?

- 5. Isolation Faits vs Extrapolations : La frontière entre le résultat scientifique brut et son adaptation sous forme de fonctionnalité produit est-elle sans ambiguïté ?

- 6. Audit des Risques d'Effets Indésirables : Le document identifie-t-il les effets pervers potentiels des mécanismes intégrés (ex. surcharge cognitive, effet Dark Pattern involontaire, rupture d'engagement) ?
