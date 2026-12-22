# 02 — Performance Core Web Vitals, Sobriété Numérique (RGESN) & Résilience Offline

## 1. Performance Web & Budgets de Ressources (Google Core Web Vitals) [N4]

La performance agit sur l'expérience et le référencement. Mesurer les Core Web Vitals au 75e percentile (p75), sur mobile et ordinateur, avec des outils gratuits (Chrome DevTools, PageSpeed Insights, et la bibliothèque JavaScript officielle web-vitals).

### 1.1 Metrics Clés Core Web Vitals (Seuils p75)

- LCP (Largest Contentful Paint) : <= 2,5 s

- Mesure le temps nécessaire pour afficher le composant visuel principal (image standard, bloc de texte majeur ou média principal).

- Objectif d'excellence : < 1,8 s.

- INP (Interaction to Next Paint) : <= 200 ms

- Mesure la réactivité globale de l'interface utilisateur lors de toutes les interactions (clics, appuis, saisies au clavier) durant tout le cycle de vie de la page. Note : L'INP a officiellement remplacé le FID (First Input Delay) en mars 2024. Le TBT (Total Blocking Time) mesuré en laboratoire n'est qu'un indice partiel de l'INP réel.

- Objectif plus exigeant, si le projet le choisit : moins de 100 ms (seuil au-delà duquel une réaction n'est plus perçue comme instantanée, [NN/g](https://www.nngroup.com/articles/response-times-3-important-limits/)).

- CLS (Cumulative Layout Shift) : <= 0,1

- Évalue la stabilité visuelle : le cumul des décalages inattendus de la mise en page.

- Objectif plus exigeant : 0 (aucun saut après le premier affichage).

### 1.2 « Ma page est lente » : trouver la cause avant de corriger

Mesurer (fiche `05`), relever l'élément en cause dans l'onglet Performance ou dans le rapport Lighthouse, corriger une chose, remesurer.

| Métrique | Regarder | Causes fréquentes et correction |
| --- | --- | --- |
| LCP | Quel élément ? Puis le temps en quatre parts : réponse du serveur, début de chargement de la ressource, téléchargement, affichage ([web.dev](https://web.dev/articles/optimize-lcp)) | Serveur lent : cache, rendu statique. Image découverte tard : la mettre dans le HTML, `fetchpriority="high"`, jamais `loading="lazy"`. Image lourde : dimensions et format. Affichage retardé : CSS ou JavaScript bloquant |
| INP | Quelle interaction, et la tâche longue qu'elle déclenche | Calcul ou rendu synchrone au clic : afficher d'abord le retour visuel, découper le travail, virtualiser les longues listes |
| CLS | Quel élément bouge, et quand | Image ou vidéo sans `width`/`height`, bandeau inséré après coup, police de repli très différente : réserver la place |

### 1.3 Budgets de Ressources Recommandés (Chargement Initial)

Repères de départ [N5] pour un site ou une application web. Les adapter au projet, à sa direction artistique et noter le choix.

- JavaScript Initial (Bundle principal) :

- Taille cible compressée (gzip / brotli) : < 150–200 Ko (repère clé de sobriété numérique et d'efficacité de chargement).

- Pas de dépendance lourde (Moment.js, Lodash complet) pour un besoin que le JavaScript natif couvre. Découper le code par route.

- Polices Web (Typography) :

- Format WOFF2.

- Optimisation : Sous-ensemblement latin (unicode-range), application de la propriété font-display: swap pour prévenir le texte invisible (FOIT).

- Limitation : Maximum 2 familles de polices et 3 graisses cumulées.

- Médias & Images :

- Formats requis : AVIF en priorité, WebP en repli.

- Dimensionnement : Attributs width et height explicitement déclarés en HTML pour réserver l'espace visuel et annuler le CLS.

- Chargement différé : `loading="lazy"` sur les images hors du premier écran (jamais sur l'image principale).

### 1.4 Performance Base de Données & Backend

- Pas de requêtes N+1 : ne pas charger des sous-ressources une par une dans une boucle ; utiliser une jointure, un chargement groupé ou une agrégation (`api-data-architecture` fiche `05`).

- Gestion des volumes de données affichés :

- Au-delà d'une centaine d'éléments, mesurer et envisager la pagination côté serveur (curseur ou limit/offset) ou la virtualisation de l'affichage.

## 2. Sobriété Numérique & Éco-conception (Référentiel RGESN) [N3]

Le Référentiel Général d'Éco-conception de Services Numériques (RGESN version 2024 — DINUM/Arcep), piloté par la DINUM et l'Arcep, est un guide de bonnes pratiques organisé en familles de critères (sobriété réseau/CPU, compatibilité avec le matériel ancien, pause des animations lors du masquage d'onglet) et non un algorithme de calcul d'un seuil carbone chiffré universel.

### 2.1 Architecture Frugale & Local-First

- Minimisation des transferts réseau : Réduire le nombre de requêtes API inutiles.

- Stratégie de Cache Amont : Exploitation maximale des mécanismes de cache navigateur (HTTP Cache Headers, IndexedDB, LocalStorage) pour stocker les référentiels statiques ou peu évolutifs.

- Faire le formatage d'affichage côté client plutôt que par un aller-retour serveur. La validation et l'assainissement qui protègent les données restent côté serveur (`clean-code-security` fiche `02`).

### 2.2 Annulation des Traitements Inutiles en Arrière-Plan

- Pas d'interrogation répétée du serveur sans condition d'activité : rafraîchir à la demande, ou pousser les événements (WebSockets, Server-Sent Events) si nécessaire.

- Mise en pause lors du changement d'onglet : Écouter l'événement document.visibilityState.

- Quand l'état passe à `hidden`, suspendre les timers, animations, flux en direct et préchargements devenus inutiles (sauf ce qui doit continuer : audio, synchronisation en cours).

### 2.3 Sobriété Matérielle & Compatibilité Long terme

- Compatibilité avec le matériel ancien : L'interface doit conserver une navigation à 60 fps sans surcharge processeur sur un smartphone milieu de gamme datant de 4 à 5 ans ou un ordinateur portable de bureautique standard.

- Lutte contre l'obsolescence logicielle : Ne pas bloquer l'accès aux interfaces pour des versions de navigateurs récentes mais non-ultra-majoritaires. Éviter le recours systématique à des scripts d'émulation (polyfills) volumineux.

## 3. Résilience Réseau & Mode Hors Connexion (Offline-First) [N3 / N4]

Toute application web doit supporter un réseau instable sans perdre la saisie ni rester bloquée. Le mode hors ligne complet (sections 3.2) ne s'impose que si le besoin le demande.

### 3.1 Détection et délais

- Écoute active des indicateurs de connexion : Surveillance continue via window.addEventListener('online') et window.addEventListener('offline').

- Délais :

- Donner à chaque requête un délai maximal explicite (`AbortController`), adapté à l'opération (ex. 5 s pour une lecture ; plus long pour un envoi de fichier).

- Une requête ne répondant pas dans la fenêtre impartie doit échouer proprement sans bloquer le fil d'exécution JavaScript.

### 3.2 Dégradation Gracieuse & Traitement Hors Ligne

- Bandeau d'information contextuel :

- En cas de perte de connectivité, basculer l'interface vers un état hors ligne visible via un bandeau discret non bloquant (ex: « Mode hors ligne — Consultation des données locales. Vos actions seront synchronisées ultérieurement »).

- Accès local aux données :

- Maintien de la consultation des contenus précédemment mis en cache (Cache API / Service Worker / IndexedDB).

- Synchronisation et Résolution des Conflits :

- Les actions d'écriture réalisées en mode hors ligne sont empilées dans une file d'attente persistante (mutation queue).

- Dès le rétablissement du réseau (online), déclenchement automatique d'une synchronisation en arrière-plan.

- Gestion d'une limite de taille maximale sur la file d'attente hors ligne afin d'éviter la saturation mémoire du stockage local.

- Cycle de Vie du Service Worker & Gestion du Cache PWA :

- Mise en place d'une stratégie claire de mise à jour des Service Workers lors des changements de version de cache pour éviter le verrouillage sur des assets obsolètes.

- Vérification et demande explicite de persistance du stockage local via l'API navigator.storage.persist() pour prémunir les données hors ligne contre la purge automatique du navigateur.

- Règle de conflit écrite (ex. Last-Write-Wins ou choix de l'utilisateur ; `api-data-architecture` fiche `05`).

### 3.3 Profilage mémoire RAM & détection de fuites (`[MEM-01..02]`)

- **[MEM-01] Protocole des 3 clichés mémoire (*3-snapshot heap diff*) [N4]** : sur une application longue session, SPA ou serveur Node, prendre (1) un cliché après stabilisation initiale, (2) répéter le parcours clé 5 à 10 fois (navigation, ouverture/fermeture modale, tri/filtre), forcer le ramasse-miettes (*GC*) et prendre un cliché (3) ; comparer les objets retenus qui croissent linéairement à chaque cycle (Chrome DevTools Memory, `node --heap-prof` ou `process.memoryUsage().rss`).
- **[MEM-02] Sources fréquentes de fuites à contrôler [N4]** : nœuds DOM détachés encore référencés, écouteurs ou observateurs non démontés (`removeEventListener`, `ResizeObserver.disconnect()`, `IntersectionObserver.disconnect()`, `clearInterval`), caches en mémoire non bornés, et URL d'objet non libérées (`URL.revokeObjectURL`).

### 3.4 Profilage système, budgets de ressources & FinOps (`#94`, `#133`, `#145`)

- **[PSYS-01] Mesurer avant d'optimiser (`#133`) [N4]** : profiler CPU, latence E/S et requêtes réseau sur données réalistes (p95, jamais moyenne seule) avant toute réécriture ; rejeter toute optimisation prématurée sans mesure avant/après.
- **[PSYS-02] Budgets mesurables de sobriété (`#94`) [N3]** : fixer un plafond explicite (poids total transfert initial, requêtes par écran, durée moyenne de traitement) dans le profil projet et vérifier l'impact à chaque lot.
- **[FINO-01] Maîtrise des coûts cloud & API (`#145`) [N4]** : estimer le coût unitaire par opération (stockage, bande passante, appels LLM/API payantes), poser des quotas/plafonds en dur et des alertes avant mise en production pour éviter les factures surprises.

## 4. Grille de Validation QA Performance & Sobriété

Avant une mise en production, pour les points qui ont un objet (seuils : sections 1 à 3).

| N° | Point de Contrôle | Domaine | Critères d'Acceptation & Seuils | Méthode / Outil de Test |
| --- | --- | --- | --- | --- |
| 01 | Core Web Vitals (p75) | Performance Client | LCP <= 2,5 s, INP <= 200 ms (remplaçant du FID), CLS <= 0,1 mesurés au 75e percentile (p75 — Mobile et Desktop). TBT utilisé en labo comme proxy partiel. | Chrome UX Report (CrUX) / PageSpeed Insights / bibliothèque JS web-vitals / Chrome DevTools |
| 02 | Budget JavaScript Initial | Empreinte Code | Bundle JS principal compressé < 150–200 Ko (gzip/brotli), repère de sobriété. Dynamic imports en place pour les sous-routes. | Vite Visualizer / Webpack Bundle Analyzer |
| 03 | Optimisation des Polices & Images | Assets Web | Polices WOFF2 uniquement avec font-display: swap. Images au format AVIF/WebP avec width/height définis ; `loading="lazy"` hors du premier écran seulement. | Audits Lighthouse / Developer Tools (Network Tab) |
| 04 | Absence de Requêtes N+1 | Backend & BDD | Aucune boucle exécutant des appels SQL/API séquentiels. Chargement groupé ou jointures vérifiés sur les API complexes. | Profiler ORM / Logs Backend / Network Tracing |
| 05 | Veille CPU & Mise en Pause | Sobriété (RGESN 2024) | Arrêt complet des animations JS, timers et requêtes de polling lorsque l'onglet est masqué (visibilityState === 'hidden'). | Chrome DevTools (Performance & Rendering Tab) |
| 06 | Résilience Réseau & Timeout | Robustesse | Chaque requête a un délai maximal. Bandeau discret en cas de perte de réseau. Simulation DevTools (« Offline » / « Slow 3G »). | Simulation "Offline" & "Slow 3G" dans DevTools |
| 07 | Comportement Offline-First | Résilience | Consultation continue des données en cache local. File d'attente bornée des mutations, gestion du cycle de vie du SW/cache et vérification de la persistance via navigator.storage.persist(). | Test fonctionnel en mode Avion sur appareil cible |
| 08 | Empreinte Mémoire & Fuites | Stabilité RAM | Aucune croissance continue des objets retenus après 5 à 10 cycles d'ouverture/navigation (`[MEM-01]`) ; observers, timers et `ObjectURL` libérés au démontage (`[MEM-02]`). | Protocole 3 clichés (DevTools Memory / `--heap-prof`) |

## Compléments : checklist « avant lancement » (Retour terrain LunAndRun, novembre 2026)

À dérouler avant une mise en ligne officielle, avec une mesure avant et après chaque correction.

| N° | Point | Critère | Méthode |
| --- | --- | --- | --- |
| 1 | Core Web Vitals des pages clés au téléphone | LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 au p75 (ou en laboratoire si pas de données réelles, en le disant) | PageSpeed Insights, Lighthouse en profil mobile |
| 2 | Photos | Vignettes aux dimensions d'affichage, format moderne (AVIF ou WebP), chargement différé hors écran | Inspection réseau |
| 3 | Scripts | Chargés à la demande, aucun script tiers inutile au premier affichage | Onglet Couverture, poids transféré |
| 4 | Hors ligne | Cache hors ligne cohérent avec les fichiers réellement servis | Test en mode avion |
| 5 | Mesure avant / après | Chiffres consignés dans le rapport de lancement | Tableau dans `docs/` |
