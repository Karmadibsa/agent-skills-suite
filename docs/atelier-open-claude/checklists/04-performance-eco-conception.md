# Checklist 04 — Performance et éco-conception (porte 5, spécialiste « Performance et sobriété »)

Statut : proposition, révisée le 2026-12-19. Source des seuils actuels : `05-portes-et-checklists.md` (porte 5). Vérificateur : `07-verificateurs.md`, ligne « Performance et sobriété », skill `qa-perf-observability`.

Légende : **[Auto]** script, **[Relecture]** Claude avec preuve, **[Responsable]** ton œil ou ta décision. **Bloquant** par défaut, *(conseillé)* sinon. Chaque point donne la preuve attendue. Pas de vert sans preuve ; « non vérifiable » compte comme rouge. Dérogation : seulement par le responsable, écrite dans `PORTES.md` (raison + date).

Origine des chiffres, notée à chaque budget : **[Source]** = vérifié sur une page officielle (liste en fin de fichier) ; **[Choix]** = seuil du projet, sans source officielle, à valider par le responsable.

---

## 1. Conditions de mesure (à respecter avant tout chiffre)

Un score sans ses conditions n'est pas une preuve. Le rapport doit les écrire.

- [Auto] **Profil mobile**, Lighthouse en throttling par défaut (« simulé » : 150 ms de latence, 1,6 Mbit/s descendant, 750 Kbit/s montant, CPU ralenti ×4). Preuve : JSON Lighthouse (`configSettings.formFactor`, `throttlingMethod`, `throttling`) archivé dans `.portes/`. *Bloquant.* [Source : Lighthouse, throttling.md]
- [Auto] **Médiane d'au moins 3 passages** par page principale, médiane calculée par script (pas à la main), les 3 scores archivés. Preuve : fichier `.portes/` avec les scores individuels. *Bloquant.* Lighthouse recommande de lancer plusieurs fois et de prendre la médiane ; son exemple est 5 passages (`lhci collect -n 5`). Voir « ce que j'ai changé ». *Recommandé : 5 passages (conseillé).* [Source : Lighthouse, variability.md]
- [Auto] Mesure sur le **build de production servi comme en ligne** (compression brotli/gzip, en-têtes de cache, HTTP/2 ou plus), jamais sur le serveur de développement. Preuve : en-têtes de réponse dans le rapport. *Bloquant.*
- [Auto] **Profil de navigateur propre** : pas d'extension, pas de cache, pas d'autre application lourde ni autre Lighthouse en parallèle. Lighthouse cite l'extension, la contention de ressources et le matériel client comme sources de variabilité. Preuve : commande de lancement (Chrome headless, profil temporaire) consignée. *Bloquant.* [Source : variability.md]
- [Auto] Même machine, même version de Lighthouse et même commande avant/après toute correction ; version de Lighthouse écrite dans le rapport. Preuve : `lighthouseVersion` du JSON. *Bloquant.*
- [Relecture] Les **pages mesurées** sont listées : toutes les pages principales du cahier des charges (porte 1), pas seulement l'accueil. Preuve : tableau page × scores. *Bloquant.*
- [Relecture] Le rapport dit si les Core Web Vitals sont du **laboratoire** (Lighthouse) ou du **terrain** (CrUX/PageSpeed Insights). Un site neuf n'a pas de données terrain : le dire, ne pas en inventer. Preuve : mention explicite dans le rapport. *Bloquant.*

## 2. Lighthouse

- [Auto] **Performance ≥ 95** (médiane). Seuil du projet, plus strict que le « vert » officiel (90–100). Preuve : scores des passages. *Bloquant.* [Choix ; couleurs : developer.chrome.com, performance-scoring]
- [Auto] **Accessibilité = 100**, **Bonnes pratiques = 100**, **SEO = 100** (médiane, donc 100 aux 3 passages en pratique). Preuve : scores. *Bloquant.* [Choix] Le 100 est atteignable mais ne prouve pas la conformité : voir la checklist accessibilité (clavier, lecteur d'écran, WCAG/RGAA).
- [Auto] Les audits échoués ou non applicables sont listés avec leur identifiant (ex. `uses-responsive-images`), même quand le score est atteint. Preuve : extrait du JSON. *Bloquant.*
- [Relecture] Aucune « astuce » pour gonfler le score (masquer du contenu au robot, retarder le contenu, détecter Lighthouse par user-agent). Preuve : recherche dans le code. *Bloquant.*
- [Auto] Le LCP, le CLS et le TBT du rapport sont lus individuellement : **LCP ≤ 2,5 s, CLS ≤ 0,1** en laboratoire mobile. Preuve : métriques du JSON. *Bloquant.* [Source : web.dev/articles/vitals]

## 3. Core Web Vitals

Seuils « bon », au 75e centile des chargements, mobile et ordinateur séparés [Source : web.dev/articles/vitals] :

| Métrique | Bon |
| --- | --- |
| LCP | ≤ 2,5 s |
| INP | ≤ 200 ms |
| CLS | ≤ 0,1 |

- [Auto] LCP et CLS au seuil ci-dessus en laboratoire (voir §2). Preuve : JSON. *Bloquant.*
- [Relecture] **INP** : Lighthouse ne mesure pas l'INP en chargement de page ; le TBT n'en est qu'un indicateur indirect (information de `qa-perf-observability`, non confirmée sur la page Lighthouse consultée). Vérifier les interactions clés (menu, formulaire, filtre) au profileur Chrome : aucune tâche longue qui bloque la réponse. Preuve : capture ou trace du panneau Performance. *Bloquant si le site a des interactions JavaScript, sinon « sans objet » justifié.*
- [Relecture] Après mise en ligne : relire les données terrain (CrUX / PageSpeed Insights) quand elles existent, au p75. Preuve : lien PageSpeed Insights + date. *(conseillé) avant porte 6 ; bloquant en porte 6 si les données existent.*
- [Relecture] Image LCP : ni `loading="lazy"`, ni chargée par JavaScript ; `fetchpriority="high"` envisagé. Preuve : balise (fichier:ligne). *(conseillé)* [Choix de bonne pratique ; non sourcé ici]
- [Relecture] Zéro décalage de mise en page : `width` et `height` sur chaque image et média, espace réservé pour les éléments injectés, polices sans saut visible. Preuve : CLS mesuré + balises. *Bloquant.*

## 4. Budgets concrets

Mesurés sur chaque page principale, chargement à froid, **octets transférés (compressés)**. Les seuils [Choix] sont des propositions à valider par le responsable du projet : aucune source officielle ne fixe de poids de page « bon ». Dépassement = écrire l'écart et sa raison ; il ne passe qu'avec dérogation écrite pour les points bloquants.

| Budget | Seuil | Statut | Origine |
| --- | --- | --- | --- |
| Poids total transféré | < 1 Mo (page courante) | *(conseillé)* | [Choix] repris de la porte 5 |
| JavaScript initial (compressé) | < 170 Ko, objectif de la suite 150–200 Ko | Bloquant | [Source : web.dev performance-budgets-101 donne 170 Ko de ressources critiques ; chiffre de 2017 pour des appareils de référence et une 3G, à lire comme repère] |
| Requêtes HTTP au premier chargement | ≤ 30 | *(conseillé)* | [Choix] |
| Images : poids unitaire | ≤ 150 Ko hors image principale (hero ≤ 250 Ko) | *(conseillé)* ; bloquant si le poids total dépasse 1 Mo | [Choix] |
| Images : format et dimensions | AVIF ou WebP, dimensions réelles d'affichage (×2 max pour écrans denses), `srcset`/`sizes`, `width`/`height`, `loading="lazy"` sous la ligne de flottaison | Bloquant | [Choix], convention de la suite |
| Polices | WOFF2 uniquement, 2 familles et 3 graisses maximum, sous-ensemble latin, `font-display: swap`, ≤ 100 Ko au total | Bloquant (format et nombre) ; (conseillé) pour 100 Ko | [Choix], convention de la suite |
| CSS | Un seul fichier critique, pas de feuille inutilisée | *(conseillé)* | [Choix] |
| Scripts tiers | 0 par défaut ; chacun justifié par écrit (données collectées listées en porte 1) | Bloquant | [Choix] |
| Nœuds du DOM | Rester bas : le DOM pèse le plus dans EcoIndex (poids 3) | *(conseillé)* ; repère : viser < 700 nœuds par page | [Choix] ; poids EcoIndex : ecoindex.fr |
| Longues listes | > 100 éléments : pagination ou virtualisation | Bloquant | [Choix], convention de la suite |

- [Auto] Budgets vérifiés par script (Lighthouse `resource-summary` / budgets, ou script réseau) ; sortie archivée. *Bloquant pour les lignes bloquantes.* Je n'ai pas vérifié la syntaxe exacte du fichier `budget.json` de Lighthouse : à valider à l'écriture du script.
- [Relecture] Chaque dépendance JavaScript ajoutée est justifiée ; pas de bibliothèque lourde pour un besoin ponctuel ; découpage par route. Preuve : `package.json` + rapport d'analyse du bundle. *Bloquant.*
- [Relecture] Pas de polling, vidéo ou animation qui tourne onglet masqué ; pas de lecture automatique de vidéo. Preuve : code (fichier:ligne) ou `visibilitychange`. *Bloquant.*
- [Auto] Cache : fichiers à nom haché servis avec un cache long ; HTML avec revalidation. Preuve : en-têtes `Cache-Control` relevés. *(conseillé)*

## 5. EcoIndex

- [Auto] **EcoIndex A (score > 80)** sur chaque page principale. Preuve : résultat EcoIndex (score, grade, DOM, requêtes, poids) archivé avec la date. *Bloquant.* Le calcul combine trois mesures : nombre d'éléments du DOM (poids 3), requêtes HTTP (poids 2), poids transféré (poids 1). [Source : ecoindex.fr/comment-ca-marche]
- Le **seuil numérique exact de chaque lettre n'a pas pu être revérifié** par cette révision (les pages consultées ne le donnent pas ; ecoindex.fr indique que le classement se fait par rapport à la base EcoIndex, sans coupures chiffrées sur la page). Le « A > 80 » vient de `05-portes-et-checklists.md` (« vérifié dans le code de `cnumr/ecoindex_js` ») : à reconfirmer dans le code avant de s'y fier. Voir « Non vérifiable ».
- [Auto] Méthode : plugin Lighthouse `lighthouse-plugin-ecoindex` (cnumr) ou service ecoindex.fr. Si le plugin est utilisé en CI, depuis la V6 (monorepo) la documentation du dépôt indique `lighthouse-plugin-ecoindex-core` pour la CI/CD. Preuve : version du plugin dans le rapport. *Bloquant.* [Source : github.com/cnumr/lighthouse-plugin-ecoindex, CHANGELOG cité]
- [Relecture] **Conditions EcoIndex ≠ conditions Lighthouse mobile.** Le service ecoindex.fr mesure avec Chrome sans interface, session vierge, fenêtre 1920×1080, attente 3 s, défilement jusqu'en bas, attente 3 s, connexion modélisée « ADSL Wi-Fi » sur poste fixe (la 4G n'est pas gérée). Écrire dans le rapport quel outil et quelles conditions ont produit le score. Preuve : mention dans le rapport. *Bloquant.* [Source : ecoindex.fr]
- [Relecture] Ne comparer que des pages de même type ; le score est un ordre de grandeur, pas une mesure précise, et ne dit rien de la maturité d'éco-conception. Preuve : rapport. *Bloquant.* [Source : ecoindex.fr]
- [Auto] Service ecoindex.fr : limite de 10 tests par jour et par domaine (429 = limite atteinte, 403 = blocage anti-robot). Prévoir la mesure locale plutôt que de relancer en boucle. *(conseillé)* [Source : ecoindex.fr]
- [Responsable] Dérogation d'EcoIndex (ex. portfolio photo où les images sont le contenu) : décision écrite dans `PORTES.md`. *Seule voie pour passer avec un B ou moins.*

## 6. RGESN (référentiel d'éco-conception)

Le RGESN (version 2024, présenté le 17 mai 2024) compte **78 critères** avec fiches de mise en œuvre et de vérification ; il est publié par l'Arcep et l'Arcom en lien avec l'ADEME, dans le cadre de la loi REEN. L'Arcep ne dit pas, sur la page consultée, qu'il soit obligatoire. La page de la DINUM le range en 9 familles : Stratégie, Spécifications, Architecture, UX/UI, Contenus, Frontend, Backend, Hébergement, Algorithmie. [Sources : arcep.fr (communiqué 17/05/2024) ; ecoresponsable.numerique.gouv.fr]

Ce n'est **pas** un score et il n'a pas de seuil chiffré : on ne peut pas le « passer » par script.

- [Relecture] Pour chaque critère du RGESN 2024 applicable à un site vitrine ou à une application web (Frontend, Contenus, UX/UI, Architecture, Hébergement, Spécifications, Stratégie), statut : respecté / non respecté / non applicable avec raison, preuve à l'appui. Preuve : tableau critère par critère dans `docs/`. *Bloquant pour le tableau rempli ; la conformité de chaque critère est une décision (voir ci-dessous).*
- [Responsable] Tu arbitres les critères non respectés : acceptés, corrigés ou non applicables. Aucun seuil de conformité du RGESN n'a été trouvé dans les sources consultées : le seuil de réussite est donc **ton choix**, écrit dans `PORTES.md`. *Bloquant.*
- [Relecture] Points RGESN les plus souvent concernés par le web, à cocher dans le tableau (formulation du projet, à rattacher aux numéros officiels lors du remplissage, je n'ai pas lu la liste des 78 critères) : pas de lecture automatique de médias, pas de défilement infini imposé, pas de ressources inutiles chargées, compatibilité avec des navigateurs et appareils anciens, durée de vie des données/images maîtrisée. *Bloquant pour la présence dans le tableau.*
- [Relecture] Déclaration d'éco-conception : le cadre prévoit qu'on puisse publier une déclaration ; décider si le projet en publie une. Preuve : décision dans `PORTES.md`. *(conseillé)*

## 7. Pièges

- **Cache et cookies** : mesurer en session vierge. Un score pris sur un navigateur « chaud » est trop bon.
- **Single run** : un passage isolé varie ; utiliser la médiane.
- **Environnement de prévisualisation** : en-têtes, compression et CDN peuvent différer de la production ; la porte 6 relance les mesures sur la vraie URL.
- **Bandeau de consentement et scripts tiers** : à mesurer avec ET sans consentement si des scripts s'ajoutent après acceptation ; le score « avant consentement » ne représente pas le poids réel.
- **Page de redirection / 404** : seules les pages en HTTP 200 sont analysées par EcoIndex ; vérifier que l'URL testée n'est pas redirigée. [Source : ecoindex.fr]
- **Anti-bot / protection CDN** : peut renvoyer 403 à l'outil EcoIndex. [Source : ecoindex.fr]
- **Défilement** : le contenu chargé au défilement (lazy-loading) compte dans EcoIndex (l'outil défile jusqu'en bas) mais pas dans Lighthouse qui ne défile pas ; ne pas comparer les deux poids.
- **Scores qui bougent sans changement de code** : mise à jour de Lighthouse, d'un script tiers ou de contenu dynamique (publicités, A/B test). Archiver la version.
- **Lab ≠ terrain** : un bon Lighthouse n'assure pas un bon INP réel.
- **Modèle CPU « ×4 »** : approximation d'un appareil milieu de gamme ; sur une machine très rapide ou très chargée, les résultats dérivent (la documentation Lighthouse suggère de calibrer le multiplicateur selon l'indice de benchmark de l'appareil). [Source : throttling.md]
- **Optimiser le score au détriment de l'usage** : ne pas supprimer une fonction utile ou l'accessibilité pour gagner des points.
- **Ne pas confondre** score EcoIndex (relatif, 3 mesures) et RGESN (référentiel de bonnes pratiques) : ils ne se remplacent pas.

## 8. Rapport à produire (format `07-verificateurs.md`)

Tableau : Point | Statut (vert / rouge / non vérifiable) | Preuve, plus sections « Hors liste » et « Non vérifié et par qui ». Joindre : version Lighthouse, commande, 3 (ou 5) scores par page, métriques LCP/CLS/TBT, budgets avec écarts, résultat EcoIndex avec outil et date, tableau RGESN.

---

## Ce que j'ai changé et pourquoi

Par rapport aux seuils et méthodes actuels (`05`, `07`, skill `qa-perf-observability`) :

1. **Seuils conservés tels quels** (Perf ≥ 95 ; A11y/BP/SEO = 100 ; EcoIndex A > 80) mais **requalifiés « choix du projet »** : l'officiel Lighthouse place le vert à 90–100 ; 95 et 100 sont plus stricts, donc tenables mais non exigés par une source.
2. **Médiane de 3 passages gardée comme minimum** ; **5 passages conseillés** : la documentation Lighthouse donne 5 comme exemple et dit que la médiane de 5 est deux fois plus stable qu'un passage unique.
3. **« Profil mobile » précisé** : throttling simulé par défaut de Lighthouse (150 ms, 1,6 Mbit/s, CPU ×4). Le skill 02 parle de « Slow 3G » en DevTools : ce n'est pas le réglage par défaut de Lighthouse (« Slow 4G » simulé), j'ai donc écrit les valeurs réelles.
4. **EcoIndex : conditions distinguées de Lighthouse** (ecoindex.fr : 1920×1080, ADSL Wi-Fi, session vierge, 10 tests/jour/domaine). La porte 5 laissait croire à un même profil mobile pour tout.
5. **INP ajouté** à la porte comme point de relecture (seuil 200 ms) car Lighthouse ne le mesure pas en chargement ; seuils LCP/INP/CLS confirmés sur web.dev.
6. **RGESN** : remplacé « DINUM/Arcep » (skill 02) par ce que disent les sources : publié par l'Arcep et l'Arcom avec l'ADEME, 78 critères, 9 familles côté DINUM. Pas de seuil chiffré : la conformité devient une **décision du responsable** avec tableau critère par critère, au lieu d'un faux point [Auto].
7. **Budgets chiffrés ajoutés**, chacun étiqueté Source ou Choix. Le seul chiffre sourcé est 170 Ko de ressources critiques (web.dev, repère ancien) ; les autres sont des propositions. Le « poids < 1 Mo » reste *(conseillé)* comme dans la porte 5.
8. **Pièges ajoutés** (cache, consentement, redirections, défilement, dérive de version).

## Non vérifiable

- **Seuils A–G d'EcoIndex** (A > 80, B 71–80, C 56–70) : non trouvés dans les pages consultées (ecoindex.fr, README de `cnumr/ecoindex_js` et `ecoindex_python`). Le code source du dépôt n'a pas pu être lu (échec de récupération du fichier). À reconfirmer dans le code avant de s'appuyer sur « A > 80 ».
- **Pondérations Lighthouse actuelles** : la page consultée donne les poids de Lighthouse 10 sans dire quelle version est la plus récente. Non utilisées dans les seuils.
- **INP vs TBT en Lighthouse** : non confirmé sur les pages consultées (celle-ci ne mentionne pas l'INP).
- **Date exacte du remplacement du FID par l'INP** : web.dev dit « stable en 2024 » ; le mois (mars) du skill 02 n'a pas été confirmé.
- **Numéros et libellés des 78 critères du RGESN** : liste non lue ; le tableau critère par critère reste à construire à partir du PDF officiel.
- **Caractère obligatoire du RGESN** : non indiqué sur la page Arcep consultée.
- **Option de médiane en CI** (`assert` / `numberOfRuns` de Lighthouse CI) et syntaxe de `budget.json` : non vérifiées.
- **Plugin `lighthouse-plugin-ecoindex`** : mode et conditions de mesure par défaut, dernière version et date (« septembre 2026 » dans `05`) non confirmés ; la page consultée ne les donne pas.
- **Valeurs [Choix]** (requêtes ≤ 30, images ≤ 150/250 Ko, polices ≤ 100 Ko, DOM < 700, bonne pratique `fetchpriority`) : sans source officielle ; à valider par le responsable ou à mesurer sur un projet réel.
- **Aucune mesure réelle** n'a été faite : cette checklist n'a pas été testée sur un site.

## Sources consultées

- https://web.dev/articles/vitals (seuils LCP/INP/CLS, p75, INP stable en 2024)
- https://developer.chrome.com/docs/lighthouse/performance/performance-scoring (poids Lighthouse 10, couleurs 90–100)
- https://developer.chrome.com/docs/lighthouse/overview (catégories)
- https://github.com/GoogleChrome/lighthouse/blob/main/docs/throttling.md (throttling par défaut)
- https://github.com/GoogleChrome/lighthouse/blob/main/docs/variability.md (variabilité, médiane)
- https://github.com/GoogleChrome/lighthouse/blob/main/docs/readme.md (aucun apport utile)
- https://web.dev/articles/performance-budgets-101 (budgets, 170 Ko)
- https://www.ecoindex.fr/comment-ca-marche/ (calcul, conditions, limites)
- https://github.com/cnumr/ecoindex_js (entrées de calcul ; pas de seuils)
- https://github.com/cnumr/ecoindex_python/blob/main/README.md (pas de seuils)
- https://github.com/cnumr/lighthouse-plugin-ecoindex (paquets, CHANGELOG V6)
- https://www.arcep.fr/actualites/actualites-et-communiques/detail/n/environnement-rgesn-170524.html (78 critères, éditeurs, 17/05/2024)
- https://ecoresponsable.numerique.gouv.fr/publications/referentiel-general-ecoconception/ (version 2, 9 familles ; lue sur 100 000 caractères sur 120 000)
