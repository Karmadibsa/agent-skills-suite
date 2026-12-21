---
title: Ingénierie IA : prompts robustes, évaluations et validité des mesures
issues: "#170, #174, #175, #177"
---

# Ingénierie IA : prompts, évaluations et mesure fiable

Un prompt qui a fonctionné une fois dans un chat ne prouve rien. En production comme dans une suite de skills, la qualité se prouve par contrats et benchmarks reproductibles.

## 1. Prompts & instructions robustes (`[PRM-01..03]`)

- **[PRM-01] Séparation stricte consignes vs données** [N3] : ne jamais concaténer directement du texte utilisateur, un document importé ou un extrait web dans la même zone d'instruction que les règles système ; délimiter explicitement les données non fiables et appliquer un contrôle déterministe côté code sur les actions sensibles.
- **[PRM-02] Sortie structurée validée côté code** [N4] : imposer un schéma JSON ou format fermé dès qu'une réponse nourrit du code, puis re-valider le résultat par parseur avant usage (avec repli sûr en cas de rejet).
- **[PRM-03] Portabilité et clarté des règles** [N4] : formuler des critères observables et des exemples courts avant/après plutôt que des adjectifs vagues (« sois excellent ») ou des tics propres à un seul modèle.

## 2. Évaluations & théorie de la mesure (`[EVL-01..03]`)

- **[EVL-01] Jeu fixe & contrôles déterministes d'abord** [N3] : avant de toucher un prompt ou un skill, geler un jeu de cas représentatifs ; exécuter d'abord des assertions objectives (fichiers créés, formats, regex, absence de fuite) avant tout juge LLM.
- **[EVL-02] Comparaison à l'aveugle & anti-régression** [N3] : comparer les variantes sur les mêmes entrées avec ordre masqué (`aveugle.html`), vérifier les journaux de déclenchement réels (`_meta.json`) et ré-exécuter les cas existants après modification.
- **[EVL-03] Validité de l'indicateur (#177)** [N2/N4] : éviter la loi de Goodhart : un proxy facile (nombre de mots, score de juge unique, couverture brute) ne remplace jamais la mesure directe de la tâche réelle réussie. Pour l'écosystème avancé (séparation planificateur/vérificateur `elephant-goldfish-model`, UI structurée `a2ui`, extraction ancrée `langextract`, prévision `timesfm`, inférence locale `google-ai-edge`), voir `docs/ecosysteme-outils-externes.md` (dépôt de la suite ; licences à vérifier au cas par cas). `aveugle.html` et `_meta.json` sont aussi des outils de ce dépôt : sur un autre projet, en garder le principe.

## Contre-exemples & recette

- **À rejeter** : modifier un skill et le déclarer « meilleur » sans relancer ni comparer ses sorties, ou injecter un mail brut sans balisage ni validation de sortie.
- **Recette** : 1 jeu de test versionné + 1 contrôle déterministe automatisé + séparation explicite `donnees` / `instructions`.

## 3. Pensée critique & autocorrection outillée (`[CRIT-01..02]`, #170)

Repère honnête : Flavell (1979) et Facione (1990) décrivent la métacognition humaine (`[N2]`) ; ils **ne prouvent pas** qu'un LLM possède une introspection fiable en boucle fermée. La fiabilité vient d'une **vérification externalisée**.

- **[CRIT-01] Pré-mortem & test de falsification [N3]** : avant de valider un changement sensible, formuler l'hypothèse d'échec la plus probable (cas limite, concurrence, erreur silencieuse, régression CSS) et écrire le test ou la commande qui prouverait ce défaut.
- **[CRIT-02] Rupture du biais d'auto-confirmation [N3]** : ne jamais déclarer « vérifié » en relisant son intention ; contrôler sur la sortie réelle exécutée (test, diff, capture) ou faire relire dans une fenêtre vierge ne contenant que la spécification et le code produit.
