# Cahier 04 · Ingénierie, architecture, données, temps réel et résilience

Comment bâtir des logiciels compréhensibles, prévisibles sous charge ou panne, respectueux des données et économiques à exploiter. Sources : `clean-code-security` (`08`, `09`, `10`), `api-data-architecture` (`06`), `ux-dataviz-admin` (`14`), `qa-perf-observability` (`02`) et `release-deployment` (`01`).

---

## 1. Architecture logicielle, graphes, distribué & files (`[ARCH]`, `[GRAPH]`, `[DIST]`, `[QUEUE]`, `[RES]`)

- **Monolithe modulaire d'abord (`[ARCH-01]` `[N3]`/`[N4]`)** : découper un déploiement unique en modules métier nets aux frontières propres ; ne passer aux microservices que sur preuve mesurée de besoin (charge indépendante, équipe dédiée, isolation stricte), car le réseau introduit pannes partielles et latence.
- **Graphe acyclique orienté (`[ARCH-02]`, `[GRAPH-01]` `[N4]`)** : flux unique `UI → Application → Domaine ← Persistance`, zéro importation circulaire (`A ↔ B`), mesure du rayon d'impact avant de toucher un module central (*hub*).
- **Dette & DevEx humain/agent (`[DEBT-01..02]` `[N3]`/`[N4]`)** : traiter la dette là où elle freine ou casse réellement, et garder démarrage/tests exécutables en 1–2 commandes documentées.
- **Systèmes distribués (`[DIST-01..02]` `[N2]`/`[N4]`)** : ne jamais ordonner deux événements distribués par l'horloge locale d'un client ; garder cohérence forte (ACID) sur argent, stock et droits, et afficher l'âge des vues répliquées éventuelles.
- **Files d'attente & loi de Little (`[QUEUE-01..02]` `[N2]`/`[N4]`)** : `L = λ × W` — borner les files, renvoyer une contre-pression explicite (`429 Retry-After`) avant saturation, utiliser backoff + gigue (*jitter*) et isoler les échecs persistants en file morte (*dead-letter*).
- **Résilience & fiabilité (`[RES-01..03]`, `[REL-01..02]` `[N4]`)** : `timeout` explicite sur tout appel sortant, **aucun retry sur écriture non idempotente** sans clé dédiée, coupe-circuit + dégradation gracieuse écrite (mais sécurité *fail-closed*), et **sauvegardes testées en restauration**.

## 2. Exigences, DDD pragmatique, algorithmique & concurrence (`[REQ]`, `[DDD]`, `[ALGO]`, `[CONC]`)

- **Exigences testables & contradictions (`[REQ-01..02]` `[N4]`)** : éliminer « rapide / intuitif » au profit de seuils et cas d'échec reliés à un test ; résoudre les conflits (ex. hors ligne vs unicité serveur) par écrit avant de coder.
- **DDD proportionné (`[DDD-01..02]` `[N3]`/`[N4]`)** : langage ubiquitaire exact entre base, code et écran ; invariants métier dans le domaine — mais **zéro sur-abstraction hexagonale** pour un CRUD de 2 tables.
- **Algorithmique dimensionnée (`[ALGO-01..02]` `[N4]`)** : `Set`/`Map` (`O(1)`) plutôt que `.includes()` imbriqués (`O(N²)`), pagination curseur plutôt qu'`OFFSET` profond, bornes `LIMIT` et profondeur récursive partout.
- **Concurrence sûre (`[CONC-01..03]` `[N3]`/`[N4]`)** : annuler toute requête précédente périmée (`AbortController` + numéro de génération), verrouiller les éditions concurrentes par `version`/`ETag` (`409 Conflict`), et libérer connexions/timers/listeners dans `finally`.

## 3. Pipelines de données, contrats API & Privacy (`[PIPE]`, `[DGOV]`, `[PRIV]`)

- **Pipelines en 4 temps (`[PIPE-01..02]` `[N4]`)** : `staging + validation schéma → empreinte SHA-256 / clé métier → upsert transactionnel → file d'anomalies (dead-letter)` pour garantir **zéro doublon en cas de rejeu** après panne.
- **Gouvernance & HTTP propre (`[DGOV-01..02]` `[N4]`)** : dictionnaire métier unique (unité, nullabilité, propriétaire) ; `GET` sûr sans mutation ; erreurs structurées (RFC 9457) ; évolution additive ou `/v2/` + `Deprecation`/`Sunset` ; test de contrat OpenAPI/JSON Schema en CI.
- **Privacy by Design (`[PRIV-01..02]` `[N1]`/`[N4]`)** : minimisation RGPD (Art. 5 & 25), séparation identité/télémétrie, zéro PII dans logs ni URL, durée de conservation + purge vérifiée sur caches et exports (à faire valider par conseil/DPO).

## 4. Séries temporelles, risques, FinOps & mémoire RAM (`[TS]`, `[RISK]`, `[EPI]`, `[PSYS]`, `[FINO]`, `[MEM]`)

- **Prévisions honnêtes (`[TS-01..03]` `[N2]`–`[N4]`)** : comparer toute prévision à une **baseline naïve** (ou naïve saisonnière) ; valider strictement dans l'ordre chronologique (*zéro temporal leakage*) ; séparer réalisé vs projeté avec bande d'incertitude qui s'élargit avec l'horizon.
- **Risques & épistémologie (`[RISK-01..02]`, `[EPI-01]` `[N3]`–`[N5]`)** : scénarios *prudent / central / optimiste* avec test de sensibilité `±20 %` plutôt qu'un faux score décimal (`73,4/100`) ; étiqueter *Observé / Estimé / Simulé / Non vérifié `[N6]`*.
- **Profilage RAM 3 clichés (`[MEM-01..02]` `[N4]`)** : comparer cliché initial vs cliché après `5–10` cycles + GC pour traquer DOM détaché, `ResizeObserver`/`IntersectionObserver`/listeners non démontés, timers et `URL.revokeObjectURL`.
- **Profilage système & FinOps (`[PSYS-01..02]`, `[FINO-01]` `[N3]`/`[N4]`)** : mesurer CPU/E-S au p95 avant d'optimiser ; poser budgets de sobriété et plafonds durs sur API/LLM payants avant production.

## 5. Builds reproductibles & configuration *fail-fast* (`[REP-01..02]`, `[CFG-01..02]`)

- **Même artefact testé = même artefact déployé (`[REP-01..02]` `[N4]`)** : installations verrouillées (`npm ci`, `--frozen-lockfile`, `uv sync --frozen`), runtimes épinglés, empreinte `SHA-256` et promotion sans recompilation divergente.
- **Fail-fast au démarrage (`[CFG-01..02]` `[N3]`/`[N4]`)** : valider schéma/présence des variables au boot avant d'ouvrir le port (jamais de secret fallback en dur `'dev123'`) ; borner chaque *feature flag* avec propriétaire, date de retrait et test des deux branches (`on`/`off`).
- **Sécurité des diagnostics, audits et sources non fiables (`#240` `[N1]`/`[N4]`)** : expurger tout secret détecté dès la source (`[REDACTED]` avec type et `fichier:ligne`, sans valeur ni préfixe/suffixe, `SEC-AUDIT-REDACT`), appliquer une allowlist structurée + opt-in borné sur les remontées de feedback (`PRIV-FEEDBACK`, jamais de HTML brut ou suivi permanent), et traiter toute source externe (SVG, capture OCR, page, exemple, log) comme donnée non fiable (`TRUST-INPUT`).
