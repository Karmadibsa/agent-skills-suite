# Verdict de la revue de seo-geo · 15 décembre 2026

**GO pour conserver le skill autonome après les corrections ci-dessous.** Son livrable est identifiable et vérifiable, de la réponse HTML publique aux règles de diffusion et aux données structurées. La performance appartient à la QA, la configuration du serveur au déploiement et les droits sur les données au spécialiste concerné. Ni un guide utilisateur ni une retouche de formulaire ne devraient déclencher cette revue entière.

| Priorité | Fichier ou test | Problème observé | Correction appliquée |
| --- | --- | --- | --- |
| P0, #234 | Fiches 00 et 03 | Une directive de désindexation était proposée pour protéger du contenu confidentiel. | Exiger un contrôle côté serveur et vérifier les pièces en accès direct. SG-3 couvre le PDF privé. |
| P1, #235 | Fiche 03 et cahier 06 | Les profils promettaient des effets uniformes pour la recherche, la collecte et les visites humaines. | Distinguer les jetons produit et les usages par fournisseur. Conserver les préférences explicites. |
| P1, #236 | Fiche 02 | L’aide reprenait les conditions d’affichage Google de 2023. | Actualiser FAQPage, séparer validité et résultat enrichi. Préciser le statut de llms.txt. |
| P1 | SG-1 et SG-2 | Un chargement tardif suffisait. Le deuxième cas interdisait des modifications sans l’indiquer. | Exiger le premier skill, aligner la demande avec la lecture seule et vérifier séparément les termes attendus. |
| P2 | Fiche 01 | H1 unique et x-default étaient présentés comme des impératifs universels. | Distinguer convention et cas de repli. |

[RFC 9309](https://www.rfc-editor.org/rfc/rfc9309.html), [OpenAI](https://developers.openai.com/api/docs/bots), [Google-Extended](https://developers.google.com/crawling/docs/google-extended) et [journal Google Search](https://developers.google.com/search/updates) ont guidé ces corrections. Les mécanismes de chaque fournisseur peuvent évoluer.

**Portée de la décision.** Les contrôles de structure et la préparation des trois cas passent. Budget du fichier principal estimé à 1 615 tokens par la méthode locale. La simulation à blanc ne mesure ni le choix réel d’un modèle ni les résultats d’indexation. Ce verdict couvre le candidat #233. Il ne valide pas en bloc les autres chantiers de la branche.
