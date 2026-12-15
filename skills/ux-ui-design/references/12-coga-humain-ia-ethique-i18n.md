# Document 12 — Accessibilité Cognitive (W3C COGA), Interactions Humain-IA, Éthique & i18n

Ce document normatif établit les exigences transversales relatives à l'accessibilité cognitive, à l'ergonomie des systèmes à intelligence artificielle, à l'éthique de la conception (anti-dark patterns) et à la résilience des interfaces internationalisées.

## 1. Accessibilité Cognitive & Diversité des Utilisateurs (W3C COGA & ISO 9241)

### 1.1 Cadre Scientifique et Niveaux de Preuve

- W3C COGA Task Force (2021) — Making Content Usable for People with Cognitive and Learning Disabilities [N1]

- ISO 9241-210:2019 — Conception centrée sur l'opérateur humain pour les systèmes interactifs [N2]

- ISO 9241-11:2018 — Ergonomie de l'interaction homme-système — Utilisabilité : Efficacité, efficience, satisfaction [N2]

- Évaluation Standardisée — System Usability Scale (SUS, Brooke, 1996) et UMUX-LITE (Finstad, 2010) [N3]

### 1.2 Règles Opérationnelles [N1 / N3]

#### A. Clarté structurelle et prévisibilité [N3]

- DO : Maintenir une cohérence spatiale stricte pour les éléments de navigation, de recherche et d'actions principales à travers tout l'application.

- DO : Avertir l'utilisateur avant tout changement de contexte majeur (ouverture de fenêtre modale, redirection externe, rafraîchissement dynamique de section).

- DON'T : Modifier la disposition des menus principaux ou la sémantique des icônes en fonction des sections de l'application.

#### B. Soutien à la mémoire et à l'attention [N3]

- DO : Mettre en œuvre la persistance automatique des données de formulaire (brouillon local) pour éviter toute perte en cas de fermeture accidentelle ou de saut d'écran.

- DO : Fournir des indicateurs d'avancement explicites avec possibilité de sauvegarder et reprendre les parcours multi-étapes sans contrainte.

- DON'T : Obcompiler la mémoire de travail de l'utilisateur en exigeant le transfert manuel de codes, d'identifiants ou d'informations d'un écran à un autre.

#### C. Délais ajustables & authentification accessible [N1] (WCAG 2.2 AA 2.2.1 & 3.3.8)

- DO : Offrir une option systématique pour désactiver, ajuster ou prolonger d'au moins 10 fois toute limite temporelle (session, expiration de saisie).

- DO : Permettre l'utilisation de gestionnaires de mots de passe, le coller automatique et la connexion biométrique ou par lien magique.

- DON'T : Imposer des épreuves cognitives pour l'authentification (puzzles, calculs mentaux, recopie de caractères altérés/CAPTCHA visuel complexe).

#### D. Langage clair et structuré [N3]

- DO : Rédiger avec des phrases courtes (moins de 25 mots), à la voix active, en définissant la première occurrence de chaque sigle ou acronyme via l'élément <abbr>.

- DO : Proposer une aide contextuelle accessible directement au point de saisie sans faire perdre le focus à l'utilisateur.

- DON'T : Employer du jargon technique interne ou des structures de phrases négatives complexes dans les messages d'erreur ou d'instruction.

## 2. Conception des Interactions Humain-IA (Human-AI Guidelines)

### 2.1 Cadre Scientifique et Niveaux de Preuve

- Amershi et al. (2019) — Guidelines for Human-AI Interaction, ACM CHI '19 (Microsoft Research) [N2]

- Google PAIR — People + AI Guidebook [N3]

### 2.2 Directives Inter-Phases [N2 / N3]

```
[ Phase 1: Avant ]    -->    [ Phase 2: Pendant ]    -->    [ Phase 3: Erreur ]    -->    [ Phase 4: Durée ]
  Expliciter capacités         Distinguer IA / Données        Offrir contrôle humain        Collecter feedback
  et limites du modèle         Afficher le niveau de confiance  Modifier / Annuler          Sans interrompre
```

#### Phase 1 — Avant l'interaction (Attentes)

- DO : Présenter clairement le périmètre fonctionnel du système IA et ses limites de précision dès l'initialisation.

- DON'T : Suggérer une omniscience ou une exactitude infaillible de l'agent conversationnel ou du moteur de recommandation.

#### Phase 2 — Pendant l'interaction (Contexte & Incertitude)

- DO : Marquer visuellement l'origine des contenus générés à l'aide d'un badge explicite (ex. Suggestion IA) pour les différencier des données système vérifiées.

- DO : Exprimer visuellement l'incertitude du modèle (ex. score de confiance ou plage de probabilité) lorsque la réponse présente une ambiguïté.

- DON'T : Insérer des suggestions générées automatiquement sans distinction typographique ou structurelle claire avec les données sources.

#### Phase 3 — En cas d'erreur ou d'incertitude (Contrôle humain)

- DO : Mettre à disposition un mécanisme immédiat de débrayage permettant d'annuler, d'éditer ou de rejeter toute proposition faite par l'IA.

- DO : Fournir une explication synthétique sur les variables ayant produit une recommandation (explicabilité/XAI).

- DON'T : Exécuter des actions destructrices ou irréversibles de manière autonome sans confirmation humaine explicite.

#### Phase 4 — Dans la durée (Apprentissage & Feedback)

- DO : Intégrer des commandes d'évaluation légères (ex. pouces haut/bas, signalement) à proximité immédiate des résultats produits.

- DON'T : Interrompre le flux de travail principal par des pop-ups de notation intrusives post-génération.

### 2.3 Patterns d'interfaces IA & copilotes (`[AIUI-01..04]`, `#65`, `#229`)

- **[AIUI-01] Aperçu / diff avant application** [N3]/[N4] : lorsqu'un copilote propose d'éditer un document, une configuration ou un lot de données, montrer la comparaison avant/après et permettre l'acceptation sélective bloc par bloc.
- **[AIUI-02] Contrôle du flux en direct** [N3] : fournir un bouton « Arrêter la génération » immédiatement focalisable au clavier pendant le streaming, plus un mécanisme « Annuler l'application » en un clic.
- **[AIUI-03] Provenance cliquable sans théâtre artificiel** [N3] : lier toute affirmation factuelle à ses sources exactes et proscrire les faux messages d'étape inventés (« Analyse des neurones… ») qui masquent l'état réel de la file ou des outils.
- **[AIUI-04] Observabilité structurée d'un agent multi-étapes (`#229`, inspiré d'`affectUI` MIT)** [N3]/[N4] : pour tout assistant qui enchaîne outils et sous-agents, exposer :
  1. **Appels d'outils en 1 ligne dépliable** : nom d'outil, statut réel, durée mesurée et résumé ; ouverture clavier vers arguments, résultat copiable et bouton *Réessayer* en cas d'échec ;
  2. **Arbre d'exécution et frise temps/coût** repliables sur les workflows complexes pour repérer où partent temps et budget ;
  3. **Boîte d'approbations centralisée** (*human-in-the-loop*) regroupant demandes de permission, contexte minimal et choix explicite avant exécution irréversible.

## 3. Éthique du Design, Prévention des Dark Patterns & Privacy-by-Design

### 3.1 Cadre Légatif et Scientifique

- Mathur et al. (2019) — Dark Patterns at Scale, ACM CSCW [N2]

- Harry Brignull (2010) — Deceptive Design Taxonomy [N2]

- RGPD (UE 2016/679) — Articles 5 (Principes) & 25 (Privacy by design/default) [N1]

- Digital Services Act (DSA) — Article 25 (Interdiction des interfaces trompeuses) [N1]

### 3.2 Règles Opérationnelles [N1 / N2]

#### A. Symétrie des choix & Neutre cognitif [N1]

- DO : Offrir une stricte équivalence visuelle et ergonomique entre l'acceptation et le refus d'une option (boutons de même taille, contraste et niveau d'effort requérant le même nombre de clics).

- DON'T : Utiliser le Confirmshaming (formulation culpabilisante pour le refus) ou le Roach Motel (inscription aisée mais désabonnement complexe).

#### B. Transparence des coûts et des actions [N1]

- DO : Exiger une action affirmative (opt-in explicite) pour toute option payante, complémentaire ou d'abonnement.

- DON'T : Pré-cocher des cases d'options payantes ou ajouter automatiquement des éléments au panier d'achat.

- DON'T : Créer une fausse urgence (Urgency pattern) via des compteurs à rebours factices ou de faux indicateurs de rareté/stock.

#### C. Minimisation et contrôle des données [N1]

- DO : Restreindre les champs de collecte au strict périmètre nécessaire au traitement en cours.

- DO : Proposer un tableau de bord permettant l'export au format standard (JSON/CSV) et la suppression complète des données personnelles en 1-clic.

- DON'T : Masquer les paramètres de confidentialité derrière des sous-menus profonds ou des terminologies ambiguës.

## 4. Internationalisation vérifiable (i18n / L10n, `#93`) & Résilience des Interfaces

### 4.1 Cadre Technique, Scientifique et Normes

- W3C Internationalization Quick Tips (langue, direction, Unicode, séparation contenu/style `[N3]`)
- Unicode CLDR & `Intl` ECMAScript (`Intl.PluralRules`, `Intl.NumberFormat`, `Intl.DateTimeFormat`, `Intl.Collator` `[N4]`)
- Revue systématique sur variations culturelles en UI/UX (`doi:10.1007/s10209-026-01365-0`, notice `[N2]`) : grande diversité intra-culturelle, éviter tout stéréotype rigide par drapeau ou nationalité.
- W3C Web Application Architecture — Offline-First Patterns `[N4]`

### 4.2 Règles Opérationnelles (`[I18N-01..04]`)

- **[I18N-01] Architecture UTF-8, `lang`/`dir` & expansion +40 % (`#93`)** [N3, N4] : activer l'i18n uniquement pour les langues réellement ciblées (zéro traduction fictive), déclarer `<html lang="…" dir="ltr|rtl">`, dimensionner en largeur intrinsèque (`fit-content`, retour à la ligne libre) avec marge `+30–40 %` plutôt que `width: 120px` ou `text-overflow: ellipsis` sur commandes critiques.
- **[I18N-02] Propriétés logiques CSS, texte bidirectionnel & icônes (`#93`)** [N3] : employer `margin-inline-start`, `padding-inline-end`, `inset-inline-start`, `text-align: start` au lieu de `left`/`right` ; tester textes bidi mixtes (numéros, URLs, identifiants LTR insérés en flux RTL via `<bdi>`/`dir="auto"`). En RTL, inverser flèches de direction/navigation, **jamais** horloges, coches ni médias selon convention.
- **[I18N-03] Pluriels CLDR & zéro concaténation (`#93`)** [N4] : proscrire `'Vous avez ' + n + ' message' + (n > 1 ? 's' : '')` ; passer par `new Intl.PluralRules(locale)` / messages complets (`zero`, `one`, `two`, `few`, `many`, `other`).
- **[I18N-04] Locale d'affichage ≠ devise réelle & fuseaux (`#93`)** [N4] : formater nombres, monnaies, dates et tris via `Intl` en séparant **langue de l'interface** (`fr-FR`, `en-GB`) de la **devise facturée** (`EUR`, `USD`) et du **fuseau IANA** (DST et nombres négatifs vérifiés) :

```js
const prix = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'EUR' }).format(-1250.5);
const heure = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/Paris' }).format(new Date());
```

#### D. Résilience réseau & Mode dégradé [N4]

- DO : Intercepter l'état de la connexion (navigator.onLine et échecs d'appels API) pour basculer l'interface en mode hors-ligne sans blocage.

- DO : Sauvegarder les saisies utilisateur dans un stockage local persistant (IndexedDB / localStorage) avec synchronisation automatique dès le rétablissement du réseau.

- DO : Indiquer clairement par un composant d'état (ex. Bannière Données en cache) la fraîcheur des informations présentées.

- DON'T : Afficher une page d'erreur générique non récupérable ou vider les formulaires en cas de micro-coupure réseau.

## 5. Grille de Validation QA (10 Points de Contrôle)

| # | Domaine | Critère d'évaluation | Méthode de vérification | Statut |
| --- | --- | --- | --- | --- |
| 01 | COGA | Absence de contrainte temporelle ou présence d'un mécanisme de prolongation d'au moins 10x. | Test manuel de temporisation & inspection WCAG 2.2 (2.2.1) | À vérifier |
| 02 | COGA | Support complet de la saisie automatique et des gestionnaires de mots de passe sans blocage du coller. | Test de saisie automatique sur formulaire d'authentification (3.3.8) | À vérifier |
| 03 | Human-AI | Distinction visuelle claire entre les données système et les suggestions d'IA via un composant dédié. | Inspection visuelle et analyse du DOM (présence de tags sémantiques) | À vérifier |
| 04 | Human-AI | Présence d'une commande permettant de modifier, révoquer ou rejeter une action générée par l'IA. | Test d'usabilité sur le flux d'interaction IA | À vérifier |
| 05 | Éthique | Parité visuelle et fonctionnelle absolue entre l'option de refus et l'option d'acceptation (Consentement). | Audit UI (mesure des ratios de contraste, dimensions et clics requis) | À vérifier |
| 06 | Éthique | Absence totale de cases pré-cochées, de frais cachés et de décompte d'urgence artificiel. | Audit du parcours de conversion et d'achat | À vérifier |
| 07 | i18n | Tolérance des conteneurs UI à une expansion textuelle de +40 % sans chevauchement ni tronquage. | Test de surcharge linguistique (injection de chaînes longues en DE/FR) | À vérifier |
| 08 | i18n | Utilisation stricte des propriétés logiques CSS (inline/block) pour le support RTL. | Code review CSS / Inversion du paramètre dir="rtl" sur <html> | À vérifier |
| 09 | i18n | Emploi exclusif de l'API Intl (et `Intl.PluralRules`) pour dates, nombres, pluriels et monnaies séparées de la locale. | Inspection du code source JavaScript / Tests unitaires i18n | À vérifier |
| 10 | Résilience | Préservation locale des données de saisie et affichage d'un statut clair lors d'une coupure réseau. | Simulation de coupure réseau (Chrome DevTools Offline Mode) | À vérifier |
