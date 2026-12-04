# 02 — Recherche documentaire, revue de littérature et vérification des sources

Statut : référentiel Écrit académique · Skill : academic-writing. Sources au §8. Pour la hiérarchie des preuves et le protocole de recherche détaillé, voir `project-discovery-validation/references/04-protocole-recherche-scientifique.md`.

## 1. Où chercher

| Besoin | Où | Remarques |
| --- | --- | --- |
| Large balayage, toutes disciplines | Google Scholar, BASE, OpenAlex, Semantic Scholar | Google Scholar mélange articles évalués et littérature grise ; vérifier le support de chaque résultat |
| Recherche francophone en sciences humaines et sociales, gestion | Cairn.info, Persée (archives de revues), OpenEdition, Érudit | Cairn : accès complet souvent via l'établissement |
| Archives ouvertes françaises | HAL (hal.science), theses.fr (thèses soutenues en France) | Versions auteur gratuites ; vérifier la version publiée si elle existe |
| Livres et ouvrages | Sudoc (catalogue des bibliothèques universitaires), catalogue de la BnF, WorldCat | Sert aussi à vérifier un ISBN |
| Bases payantes de l'école | ScienceDirect, Business Source (EBSCO), Emerald, JSTOR, Xerfi, Statista, Europresse… selon l'abonnement | Demander la liste à la bibliothèque ou au centre de documentation de l'école |
| Santé, sport, psychologie | PubMed, Europe PMC, APA PsycInfo (si abonnement) | |
| Revues en accès ouvert | DOAJ, Unpaywall (trouver une version légale gratuite) | |
| Données publiques | INSEE, Eurostat, data.gouv.fr, OCDE | Citer le jeu de données, sa date et sa table exacte |
| Textes officiels | Légifrance, EUR-Lex, sites des autorités (CNIL, ANSSI…) | Citer la version en vigueur à une date |

L'IA conversationnelle n'est **pas** une base documentaire : elle peut suggérer des pistes ou des mots-clés, jamais fournir une référence à citer sans vérification. Les références générées par des modèles de langage sont souvent inventées ou erronées [Walters & Wilder 2023, N2].

## 2. Équation de recherche et traçabilité

- Lister les **concepts** de la question de recherche, puis pour chacun les synonymes en français et en anglais.
- Combiner : `("habit formation" OR "habitude") AND ("physical activity" OR "activité physique") AND (app OR application)`.
- Filtrer : période, langue, type de document, discipline.
- Noter dans un **journal de recherche** : date, base, équation, filtres, nombre de résultats, nombre retenu. C'est ce qui permet d'écrire la partie « méthode de la revue » et de la refaire.

Pour une revue systématique (exigée dans certains mémoires de recherche), suivre PRISMA 2020 : diagramme de flux identification → sélection → éligibilité → inclusion, avec les motifs d'exclusion [Page et al. 2021, N3]. Pour un mémoire professionnel, une revue narrative suffit le plus souvent, mais la méthode de recherche reste décrite en quelques lignes.

## 3. Évaluer une source

| Question | Bon signe | Signal d'alerte |
| --- | --- | --- |
| Qui parle ? | Auteurs identifiés, affiliation, expertise du domaine | Auteur absent, site commercial qui vend la solution qu'il évalue |
| Où est-ce publié ? | Revue évaluée par les pairs, éditeur universitaire, institution publique | Revue prédatrice (frais de publication, évaluation en quelques jours, comité inconnu) : vérifier avec Think. Check. Submit. et DOAJ |
| Quand ? | Date compatible avec le sujet ; travaux récents pour un domaine qui bouge | Chiffre de marché de plus de 5 ans présenté comme actuel |
| Sur quoi ça repose ? | Méthode décrite, échantillon, limites discutées | Affirmation sans données ; échantillon minuscule généralisé |
| Est-ce toujours valable ? | Non rétracté, cité par d'autres | Article rétracté : vérifier sur la page de l'éditeur et dans la base Retraction Watch (désormais diffusée par Crossref) |

Le test CRAAP (actualité, pertinence, autorité, exactitude, objectif) résume ces questions [Blakeslee 2004, N4]. Le niveau de preuve d'une source (méta-analyse, essai, étude observationnelle, avis d'expert, article de presse) se note avec la grille de `project-discovery-validation` fiche `04` §2.

Littérature grise (rapports d'institutions, livres blancs, articles de presse, études de cabinets) : utilisable, surtout en mémoire professionnel, mais **signalée comme telle** et jamais seule pour soutenir une affirmation centrale.

## 4. Vérifier chaque référence (protocole)

Une référence entre dans le document seulement après ce contrôle. Il s'applique à toutes, et en particulier à celles proposées par une IA, un camarade ou trouvées dans une bibliographie d'un autre auteur.

| Type | Vérification | Outil |
| --- | --- | --- |
| Article avec DOI | Le DOI résout vers la bonne page ; titre, auteurs, année, revue, volume, pages concordent | `https://doi.org/<DOI>` ; métadonnées via l'API Crossref `https://api.crossref.org/works/<DOI>` |
| Article sans DOI | Retrouvé sur le site de la revue ou dans une base (Cairn, Persée, HAL) | Recherche du titre exact entre guillemets |
| Livre | ISBN trouvé dans un catalogue, édition et année correctes | Sudoc, BnF, WorldCat |
| Page web, rapport en ligne | L'URL s'ouvre, le contenu cité y figure ; archivage conseillé | Navigateur ; Wayback Machine (web.archive.org) pour figer la version citée |
| Texte légal | Version en vigueur à la date citée | Légifrance, EUR-Lex |
| Chiffre précis | Le chiffre figure à la page citée, avec la même unité et le même périmètre | Lecture du passage |

Statuts de vérification, à porter dans la matrice de littérature (§5) :

- `vérifiée` : retrouvée à la source, métadonnées concordantes, passage cité lu ;
- `vérifiée (résumé seul)` : existence confirmée, seul le résumé a été lu ; on ne cite alors que ce que dit le résumé ;
- `citée dans` : lue chez un autre auteur ; se cite en citation secondaire (fiche `03` §3) ;
- `à vérifier` : non retrouvée ou métadonnées discordantes ; **ne part pas dans un livrable**.

Une IA qui ne peut pas ouvrir la source (pas d'accès réseau, accès payant) le dit et laisse le statut `à vérifier` ; elle ne complète jamais un DOI, une page ou un numéro de volume « de mémoire ». Le script de la fiche `04` résout les DOI du document avec l'option `--en-ligne` ; sans réseau, ce contrôle est « Non fait ».

## 5. La matrice de littérature

Une revue de littérature s'organise par **concepts**, pas par auteurs : la matrice concept × source aide à voir les accords, les désaccords et les manques [Webster & Watson 2002, N3].

| Réf. | Source (APA courte) | Type, niveau de preuve | Concepts traités | Résultat principal (avec page) | Limites | Utilisée en section | Vérification |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R01 | Auteur (année) | Méta-analyse, N2 | Habitude, rappels | … (p. 12) | Échantillons étudiants | 2.1, 2.3 | vérifiée |
| R02 | Auteur (année) | Rapport institutionnel, littérature grise | Marché | … (p. 4) | Déclaratif | 1 | vérifiée (résumé seul) |

Elle sert ensuite à écrire chaque paragraphe de l'état de l'art : une idée, les sources qui la soutiennent, celles qui la nuancent, ce qui reste ouvert. La matrice peut être jointe en annexe si le guide le valorise.

## 6. Écrire l'état de l'art

- Synthétiser : « Trois études concordent sur… (A, 2019 ; B, 2021 ; C, 2023), mais D (2022) observe l'inverse chez… » plutôt qu'une suite de résumés auteur par auteur.
- Dire les désaccords et les limites ; c'est ce qui montre la maîtrise du sujet.
- Terminer par le **manque** que le travail vient combler : il justifie la question de recherche (fiche `01` §4).
- Chaque phrase qui affirme un fait non général porte une citation.

## 7. Critères de recette

| Critère | Méthode |
| --- | --- |
| Chaque référence de la bibliographie a un statut de vérification | Matrice de littérature, colonne « Vérification » |
| Aucune référence `à vérifier` dans le livrable | Filtre sur la matrice |
| Chaque DOI résout | `verifier_livrable.py --en-ligne` (fiche `04` §6) |
| Les recherches sont reproductibles | Journal de recherche (§2) |
| Le niveau de preuve des affirmations centrales est indiqué ou défendable | Relecture de l'état de l'art |

## 8. Sources

- Blakeslee, S. (2004). The CRAAP test. *LOEX Quarterly*, *31*(3). [N4]
- Page, M. J., McKenzie, J. E., Bossuyt, P. M., Boutron, I., Hoffmann, T. C., Mulrow, C. D. et al. (2021). The PRISMA 2020 statement: An updated guideline for reporting systematic reviews. *BMJ*, *372*, n71. https://doi.org/10.1136/bmj.n71 [N3]
- Walters, W. H. et Wilder, E. I. (2023). Fabrication and errors in the bibliographic citations generated by ChatGPT. *Scientific Reports*, *13*, 14045. https://doi.org/10.1038/s41598-023-41032-5 [N2]
- Webster, J. et Watson, R. T. (2002). Analyzing the past to prepare for the future: Writing a literature review. *MIS Quarterly*, *26*(2), xiii‑xxiii. [N3]
- Think. Check. Submit. (s. d.). Liste de contrôle pour choisir une revue de confiance. https://thinkchecksubmit.org [N4]
