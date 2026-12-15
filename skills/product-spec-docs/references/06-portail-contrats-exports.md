# Relier le produit à son aide

Pour une démonstration autonome, suivre [la première lecture et le diagnostic du pilote](../assets/reprise/README.md).

## API et erreurs · DOC-API-01, ERR-H01

Relever les interfaces déployées, y compris événements, commandes, webhooks et traitements planifiés. Choisir la référence maintenue par le projet. Pour HTTP documenter dans [OpenAPI](https://spec.openapis.org/oas/) méthode, chemin, version, finalité, droits, paramètres, corps, types, unités, valeurs absentes, pagination, tri, limites, concurrence, effets, répétition sûre, fin de support et exemples fictifs de succès et d’échec. Adapter au protocole pour GraphQL, gRPC ou événements. Tester le contrat par rapport aux routes et réponses réelles. Restreindre l’accès aux références internes et désactiver les opérations sensibles en console de documentation.

Pour chaque erreur, établir un registre par code métier stable. Séparer statut HTTP, sens pour la personne, diagnostic interne et consigne de reprise. Rendre l’erreur perceptible au clavier et annoncée, préserver la saisie si possible et pointer vers la procédure. Associer un identifiant opaque copiable. Pour HTTP, [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457.html) permet un problème structuré avec des extensions comme `code` et `traceId`. Ne jamais exposer de pile technique, requête SQL ou secret.

Exemple fictif, `FLOW-GLPI-UNAVAILABLE`. « Le catalogue des flux est indisponible. Réessayez la lecture plus tard. » Le support retrouve le même identifiant dans un événement structuré horodaté, avec niveau, composant et opération. Conserver la cause derrière les droits adaptés. Définir accès, masquage, rétention, rotation et alertes selon le risque, suivant les [conseils de journalisation OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html). Une écriture au résultat incertain exige d’abord une réconciliation. Pour la lecture, borner délai et tentatives.

## Recherche · DOC-PORTAL-01

Entrées globales et contextuelles, navigation par rôle, module, version et tâche. Déterminer le périmètre autorisé côté serveur **avant** de calculer titres, index, suggestions, extraits, compteurs, réponses et exports. Isoler les caches et invalider les droits révoqués. Tester les URL directes et pièces jointes. Un filtre JavaScript sur un index commun ne protège aucune donnée.

Prioriser les codes exacts et les chemins, puis titres, alias validés et texte. Traiter accents, pluriels et fautes légères sur le langage courant. Rendre la recherche navigable au clavier, annoncer le nombre de résultats et prévoir chargement, erreur, hors ligne et absence de résultat avec issue utile. Tester au téléphone et avec une technologie d’assistance. Consulter [WCAG 2.2](https://www.w3.org/TR/WCAG22/).

| Contrainte | Choix à comparer sur les mêmes requêtes |
| --- | --- |
| Quelques pages de même diffusion | Fichier autonome filtré avant diffusion ou [Pagefind](https://pagefind.app/docs/) pour un site statique. Reconstruire à la publication. |
| Données dans une base existante | [SQLite FTS5](https://www.sqlite.org/fts5.html) ou recherche PostgreSQL à évaluer avec le cloisonnement existant. |
| Classement avancé, plusieurs corpus | Comparer Meilisearch, Typesense et [Elasticsearch avec synonymes](https://www.elastic.co/docs/solutions/search/full-text/search-with-synonyms). Mesurer pertinence, sécurité, latence, exploitation, licences, mémoire et coût des mises à jour. |

Décision du pilote, quelques articles embarqués et aucun service supplémentaire. Une recherche de « flux » doit trouver le guide autorisé. Une recherche par code doit mener au bon diagnostic. Relever échecs et temps d’accès avant de changer de moteur.

## Sortie et reprise · DOC-EXPORT-01

Produire page, chapitre et corpus autorisé depuis les mêmes données. Indiquer version, langue, restriction de diffusion, statut, portée et génération. Proposer Markdown UTF-8 autonome, archive avec index, chemins relatifs et pièces autorisées, et PDF à texte sélectionnable. Vérifier sommaire cliquable, pagination, signets, contrastes, tableaux longs et équivalents textuels. Inclure contrats, erreurs et sources de schémas selon droits. Bannir les dépendances à un service distant dans le secours hors ligne.

Tester réellement la lecture sans réseau, la recherche d’un code et la réutilisation dans un wiki distinct. Consigner ce qui a été perdu. Un ZIP lisible ne démontre ni l’import ni la compréhension. Le pilote de `assets/reprise` génère un dossier **par public**. Les identités y sont simulées, la sélection d’un public est réservée à l’opérateur qui génère l’aide. Ne jamais livrer le corpus source d’un projet privé à tous les lecteurs.
