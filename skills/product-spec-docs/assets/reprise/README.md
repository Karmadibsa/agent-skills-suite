# Reprendre le pilote de cartographie des flux

Ici, on relie deux applications fictives et on apprend à dépanner une lecture. Les opérations sont simulées, sans serveur, écriture persistante ni connexion à GLPI. Python 3.10 ou plus récent suffit. Ouvrir un terminal dans le dossier contenant ce guide.

## Première lecture

1. Lancer `python flux.py lire`. Le résultat contient 200 et le lien CRM → ERP.
2. Lancer `python construire.py admin sortie-admin`. Ouvrir `sortie-admin/index.html` dans un navigateur. Le dossier de sortie doit être neuf pour exclure les résidus d’un export précédent.
3. Rechercher « import GLPI » puis « GET /flux ». Exporter le chapitre Exploitation et retrouver le code dans le PDF via la boîte d’impression. Le fichier guides.zip s’ouvre hors ligne et contient un index Markdown.
4. Refaire la génération avec `python construire.py metier sortie-metier`. Cette version n’inclut aucun diagnostic GLPI. Les autres publics sont `integration` et `support`. Seul l’éditeur choisit la diffusion. Ce générateur ne gère aucune authentification. Diffuser uniquement le dossier prévu pour le destinataire, jamais le corpus source.

## Isoler une panne

Lancer `python flux.py lire --panne`. Le code de sortie 1 est attendu. Chercher FLOW-GLPI-UNAVAILABLE dans le guide du support. Comparer le traceId de la réponse à celui du journal sur la sortie d’erreur. Retirer le paramètre de panne pour retrouver 200. [Schéma éditable du diagnostic](diagnostic.svg).

## Première modification

Dans [flux.py](flux.py), la commande ajouter rejette une liaison vers la même application. Comparer `python flux.py ajouter CRM CRM` et `python flux.py ajouter CRM ERP`. Le premier résultat est 422, le second 201. Essai proposé sur une copie de travail, rendre la comparaison insensible à la casse. Ajouter le cas CRM → crm au test de régression et préciser la règle dans [le corpus](corpus.json). Revenir à la version initiale de ces fichiers pour annuler l’exercice.

| Objet observé | Source et article | Preuve |
| --- | --- | --- |
| GET /flux | [Contrat](openapi.json), lire-flux | Lecture 200 et 503 |
| POST /flux | Contrat, ajouter-flux | Réponses 201 et 422 |
| FLOW-SAME-ENDPOINT | corriger-flux | Égalité des deux applications |
| FLOW-GLPI-UNAVAILABLE | incident-glpi | Correspondance entre événement et réponse |

La fonction verifier dans [construire.py](construire.py) compare les inventaires et contrôle la structure des articles. Depuis la racine du dépôt, exécuter `python scripts/test_check_reprise.py` puis, avec Playwright et Chromium installés, `node scripts/test_reprise.mjs`. La comparaison porte sur les opérations et les codes, sans validation exhaustive des schémas HTTP. Les dates de génération ne certifient aucune relecture.

**Recette à froid non testée par un humain.** Le test d’import dans un wiki indépendant, la revue avec lecteur d’écran et les délais de reprise restent à documenter selon la [fiche 07](../../references/07-reprise-humaine.md).
