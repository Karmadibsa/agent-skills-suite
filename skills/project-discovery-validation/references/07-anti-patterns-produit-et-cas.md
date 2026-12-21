# 07 — Anti-Patterns Produit, Études de Cas & Prompts Prêts à Injecter

Statut : Référentiel Discovery & Roadmap V2.0 · Skill : project-discovery-validation

## 1. Catalogue des 8 Anti-Patterns Produit à Éliminer Avant de Coder

Huit erreurs de conception fréquentes à chercher pendant le cadrage.

| N° | Anti-Pattern Produit | Pourquoi c'est nocif (base scientifique / terrain) | Correction recommandée |
| --- | --- | --- | --- |
| 1 | Syndrome du Couteau Suisse (Feature Creep) | Paradoxe du choix (Schwartz) : la surabondance d'options augmente l'anxiété, provoque la paralysie décisionnelle et alourdit la charge cognitive. Entraîne systématiquement un retard de livraison et une dette UX dès le lancement. | Isoler les 2 à 3 fonctionnalités Must-be (modèle de Kano). Fixer le périmètre du MVP et reporter les fonctionnalités secondaires en V1.1+. |
| 2 | IA Générative partout (Shiny Object Syndrome) | Seuil de Doherty (~400ms) : la latence des LLM (souvent > 1 s) ralentit le parcours. S'y ajoutent les coûts d'infrastructures récurrents, l'imprédictibilité des réponses et le risque d'hallucination sur des tâches simples. | Employer des règles déterministes, de la logique booléenne ou des filtres codés en dur lorsque la logique métier est connue. Réserver les LLM exclusivement aux problèmes à forte ambiguïté textuelle ou contextuelle. |
| 3 | Gamification punitive (Streaks rigides, classements) | Self-Determination Theory (Deci & Ryan) : la contrainte externe et la menace de perte détruisent la motivation intrinsèque. La rupture d'une série (streak) provoque un sentiment d'échec et entraîne l'abandon définitif du produit. | Privilégier une continuité souple (ex: objectifs hebdomadaires), des bilans bienveillants, et valoriser la progression personnelle sans comparaison sociale forcée ni culpabilisation. |
| 4 | Compte obligatoire avant la valeur (Registration Wall) | Chute du Time-to-First-Value (NN/g) : forcer la création de compte au premier lancement crée une friction d'acquisition critique. L'utilisateur refuse de s'engager sans avoir mesuré la valeur réelle de l'outil. | Adopter une approche Local-First ou un mode invité immédiat. Différer l'inscription et la solliciter uniquement lorsqu'une action nécessite une synchronisation multi-appareils ou une sauvegarde distante. |
| 5 | Tableau de bord passif (Vanity Metrics) | Loi de Hick & Principes de Stephen Few : accumuler des indicateurs statiques surcharge l'attention visuelle sans orienter la décision. Voir une donnée sans pouvoir agir génère de la frustration et de l'inattention. | Restreindre le tableau de bord aux seules données décisionnelles. Chaque élément affiché doit être directement couplé à une action concrète à exécuter ou à une prise de décision immédiate. |
| 6 | Prison de données (Format propriétaire) | Anxiété de rétention et rejet technique : le verrouillage des données (lock-in) suscite une défiance immédiate chez les utilisateurs avertis et freine l'adoption (signaux récurrents sur GitHub/Reddit). | Implémenter dès le MVP des modules d'exportation et d'importation intégrés dans des formats standards ouverts (JSON, CSV, Markdown). |
| 7 | Architecture par couches (Big Bang Slicing) | Biais d'engagement & méthodologie Lean : construire séparément toute la base de données, puis toutes les API, retardera l'accès aux tests utilisateurs. Les fausses hypothèses de conception sont découvertes trop tard. | Structurer le développement en tranches verticales (Vertical Slicing). Chaque jalon doit livrer une fonctionnalité complète, du stockage à l'interface utilisateur, testable en conditions réelles. |
| 8 | Configuration préalable obligatoire | Loi de Tesler (Conservation de la complexité) : imposer la saisie de nombreux paramètres avant la première utilisation transfère injustement la complexité du système sur l'utilisateur. | Fournir des configurations par défaut prêtes à l'emploi et opérationnelles dès le premier lancement. Permettre l'ajustement progressif des paramètres experts in situ. |

## 2. Trois cas fictifs « avant / après »

Cas **inventés pour l'exemple** : ils montrent la différence entre une réponse complaisante et un arbitrage avec ce skill. Les verdicts finaux utilisent les quatre statuts de la fiche 00.

### Cas 1 — Application de reprise d'activité physique

- Demande initiale : « Intégrer un système de séries quotidiennes (streaks) avec perte de points en cas de jour manqué, complété par un classement public entre utilisateurs. »

- Analyse de l'IA complaisante : « Excellente idée d'engagement ! Nous allons créer un tableau de bord avec des animations de flammes pour la série et un système de badges de bronze à diamant. »

- Arbitrage skill `project-discovery-validation` : ÉCARTÉ / ADAPTÉ

- Base scientifique : Selon la Théorie de l'Auto-détermination (Deci & Ryan), des punitions (points perdus, série brisée) risquent de transformer une motivation personnelle (santé, bien-être) en contrainte externe. En cas de première journée manquée (imprévu, fatigue), l'utilisateur peut vivre une rupture et abandonner.

- Décision : Suppression des streaks quotidiens stricts. Remplacement par un indicateur de régularité hebdomadaire souple (ex: "3 séances cette semaine"). Aucune pénalité en cas d'interruption et masquage des classements publics au profit d'objectifs individuels.

### Cas 2 — Application de budget personnel local-first

- Demande initiale : « Développer un moteur d'IA générative et OCR capable de photographier, scanner et catégoriser automatiquement chaque ticket de caisse dès le MVP. »

- Analyse de l'IA complaisante : « Très moderne ! Nous allons intégrer un modèle de vision par ordinateur couplé à un LLM pour extraire chaque ligne d'article et la mapper dans une base de données. »

- Arbitrage skill `project-discovery-validation` : REPORTÉ (V2) / ADAPTÉ

- Base technique & UX : Complexité d'ingénierie disproportionnée pour un MVP. Les taux d'erreur de l'OCR sur tickets froissés ou mal éclairés gênent la prévisibilité attendue d'un outil financier. Le traitement d'image ajoute de l'attente.

- Décision : Reporter le module vision/IA en V2. Pour le MVP, implémenter un import rapide de fichiers bancaires (CSV/OFX) associé à un moteur de règles déterministes par mots-clés (exemple : « si le libellé contient LOYER, classer en Logement »). Traitement immédiat, sans coût, et une erreur se corrige en changeant la règle.

### Cas 3 — Outil d'organisation d'événements et de cadeaux

- Demande initiale : « Ajouter 12 graphiques analytiques sur le tableau de bord principal (répartition des coûts par catégorie, évolution temporelle des achats, diagrammes en camembert). »

- Analyse de l'IA complaisante : « Superbe pour le suivi ! Nous pouvons afficher des diagrammes circulaires, des histogrammes empilés et des courbes de tendance dès la page d'accueil. »

- Arbitrage skill `project-discovery-validation` : ÉCARTÉ

- Base ergonomique : Loi de Hick & Principes de Stephen Few. Dans le cadre de l'organisation d'un événement, l'utilisateur cherche à exécuter des tâches logistiques précises. L'accumulation de visualisations passives engendre une surcharge cognitive inutile.

- Décision : Suppression des graphiques analytiques. Remplacement par un tableau de bord opérationnel orienté action à 100% : une liste synthétique affichant uniquement deux informations critiques — Qui n'a pas encore de cadeau attribué ? et Quelles commandes restent à effectuer ? avec boutons d'action directe.

## 3. Prompt Maître Prêt à Injecter

Ce prompt lance le protocole complet du skill, avec une posture critique.

```text
Applique les règles du skill "project-discovery-validation".

Critique sans complaisance mon idée ou ma demande de fonctionnalité, pour m'éviter de coder un produit inutile, trop complexe ou pénible à utiliser.
N'invente aucun retour, concurrent ou chiffre. Sans accès web, dis-le et donne les requêtes à lancer.

Voici les informations sur mon projet / ma fonctionnalité :

- Idée / Fonctionnalité : <DÉCRIRE VOTRE PROJET OU VOTRE FEATURE ICI>

- Cible visée : <PRÉCISER LES UTILISATEURS CIBLES>

- Problème supposé : <PRÉCISER LE PROBLÈME À RÉSOUDRE>

Suis le protocole ci-dessous et réponds de façon structurée :

---

### 1. Analyse des Signaux Terrain & État de l'Art

- Quels sont les retours récurrents ou frustrations identifiées sur ce type d'outil (retours types GitHub Issues, Reddit, Forums spécialisés) ?

- Quels sont les concurrents existants et pourquoi la plupart des solutions commettent-elles des erreurs de sur-conception ?

### 2. Définition du Job-To-Be-Done (JTBD) & Priorisation

- Rédige le JTBD principal sous la forme : "Quand [situation], je veux [action], afin de [bénéfice mesurable]."

- Kano (Must-be, Performance, Attractive) seulement si je fournis des réponses d'utilisateurs.

- Classe chaque fonctionnalité en Must / Should / Could / Won't avec une raison. Score RICE seulement si je fournis des données réelles.

- Identifie la métrique clé de succès (North Star Metric) et ses indicateurs secondaires.

### 3. Évaluation Scientifique, Risques & Viabilité Économique

Évalue la proposition sur les points suivants :

- Principes UX & Psycho : Loi de Hick, Charge cognitive (Sweller), Seuil de Doherty (~400ms), Self-Determination Theory (Deci & Ryan), Paradoxe du Choix (Schwartz), Loi de Tesler.

- Registre des Risques & RGPD : Identification des risques critiques (techniques, légaux, conformité RGPD / données sensibles) et mesures de mitigation.

- Estimation économique (Lean Business Case / TCO) : Évaluation simplifiée des coûts d'infrastructure, de la complexité de maintenance et du ROI estimé.

### 4. Challenge & Contre-Argumentation Obligatoire

- Donne au moins 2 raisons scientifiques ou techniques pour lesquelles cette fonctionnalité ou ce projet risque d'échouer s'il est développé tel quel.

- Propose une ALTERNATIVE 3× PLUS SIMPLE à coder, ne nécessitant aucune sur-ingénierie (sans IA inutile, sans base de données complexe, ou sans workflows superflus).

### 5. Arbitrage & Roadmap de Validation par Jalons

Rends un verdict parmi : [VALIDÉ] / [ADAPTÉ] / [À TESTER AVANT DE CODER] / [ÉCARTÉ ou REPORTÉ].

Découpe selon les jalons de la suite :

- Jalon 0 (Cadrage) : Hypothèses critiques, JTBD et périmètre du cadrage.

- Jalon 1 (Noyau Métier) : Modèle de données minimal, règles métiers déterministes.

- Jalon 2 (MVP Testable & Prototype HTML) : Prototype fonctionnel et fonctionnalités Must-be testables.

- Jalon 3 (Stabilisation V1.0) : Tests de montée en charge, sécurité, RGPD et retours utilisateurs.

- Jalon 4+ (Évolutions & Découverte Continue) : Fonctionnalités secondaires, intégrations et IA contextuelle.
```

## 4. Grille de comparaison avec et sans ce skill

Pour comparer des réponses avec et sans ce skill. Les colonnes décrivent des **attentes à vérifier** : aucun gain n'est mesuré ici.

| Critère d'Évaluation | Risque sans ce skill | Attendu avec ce skill | Effet à vérifier |
| --- | --- | --- | --- |
| Complaisance & Esprit Critique | Validation immédiate des idées, enthousiasme sans nuance, encouragement à la sur-conception. | Challenging systématique, identification des biais produit, rejet des fonctionnalités superflues. | Élimination des fonctionnalités à faible valeur ajoutée dès le cadrage (réduction du périmètre MVP). |
| Couverture des Risques & RGPD | Absence d'analyse des risques techniques, légaux ou de confidentialité des données. | Registre des risques obligatoire, évaluation de l'impact RGPD et identification des points de défaillance. | Anticipation des blocages réglementaires et architecturaux avant la phase de développement. |
| Rigueur des Sources & UX | Conseils génériques sans fondement théorique ni métriques de validation précises. | Application rigoureuse des lois UX (Hick, Tesler, Doherty ~400ms, SDT), priorité motivée et mesure de succès. | Décisions produit appuyées sur des principes scientifiques reconnus et mesurables. |
| Structure de la Roadmap | Plan d'action linéaire, découpage par couches (DB, API, Front) favorisant l'effet Tunnel. | Découpage strict en tranches verticales (Jalons 0 à 4+) axé sur la valeur testable. | Livraison accélérée d'un MVP opérationnel et testable en conditions réelles. |
