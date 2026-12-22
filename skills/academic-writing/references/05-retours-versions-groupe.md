# 05 — Retours du tuteur, versions datées, travail de groupe et défense

Statut : référentiel Écrit académique · Skill : academic-writing. Sources au §6.

## 1. Tableau de suivi des retours

Chaque retour (commentaire Word, courriel, remarque orale en point de suivi, grille annotée) devient une ligne. Le tableau vit à côté du document (`docs/memoire/suivi-retours.md` ou un onglet du tableur de la matrice d'exigences).

Lignes d'exemple **fictives** :

| ID | Date | Source | Version commentée | Commentaire (cité ou résumé fidèle) | Avis | Modification faite | Où | Statut |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| RT-01 | 2027-01-08 | Tuteur, commentaire Word | v0.3 | « La question de recherche est trop large » | d'accord | Question resserrée sur les débutants de 18–30 ans | Intro, §1.3 | fait |
| RT-02 | 2027-01-08 | Tuteur, oral | v0.3 | Ajouter une étude de marché | pas d'accord, nuance : hors consigne, mais 3 chiffres de contexte utiles | Encadré de contexte chiffré, sources INSEE | §1.1 | fait, à confirmer au prochain point |
| RT-03 | 2027-01-15 | Relecteur pair | v0.4 | Figures illisibles en noir et blanc | d'accord | — | Fig. 2, 4 | à faire |

Règles :

- **Avis avant d'agir** : pour chaque retour, dire si l'on est d'accord, d'accord avec une nuance ou pas d'accord, avec la raison (consigne, grille, source), puis attendre l'accord de l'étudiant avant de modifier le texte. Un désaccord avec le tuteur se discute avec lui ; il ne se règle pas en ignorant le commentaire.
- Statuts : `à faire`, `en cours`, `fait`, `refusé (raison)`, `à confirmer`. Un retour « refusé » garde sa raison écrite : c'est ce qu'on répondra au tuteur ou au jury.
- À l'envoi de la version suivante, joindre un **résumé des modifications** tiré du tableau (« 12 retours traités, 2 discutés, 1 reporté ») : le tuteur relit plus vite et voit que ses remarques ont compté.
- Un retour qui touche une exigence de la consigne met aussi à jour la matrice de la fiche `01` §2.
- Les commentaires Word sont **résolus ou supprimés** dans le document une fois reportés dans le tableau ; le script de la fiche `04` signale ceux qui restent.

## 2. Versions datées

- Chaque envoi (tuteur, pair, dépôt) produit une version figée : `AAAA-MM-JJ_livrable_v0.4.docx` et son PDF, jamais écrasée. La version de travail garde un nom stable.
- Numérotation : `v0.x` pendant la rédaction, `v1.0` au dépôt, `v1.1` pour une correction après dépôt si l'établissement l'autorise.
- Un journal des versions (date, destinataire, changements principaux, lien vers les retours traités) tient en quelques lignes en tête du tableau de suivi.
- Avec Git (texte en Markdown, LaTeX, ou `.docx` versionné tel quel) : une étiquette par version envoyée (`git tag livrable-v0.4`). Le `.docx` étant binaire, le tableau de suivi reste la trace lisible des changements.
- Archiver la version déposée et l'accusé de dépôt (courriel, capture de la plateforme) : c'est la preuve en cas de litige.

## 3. Travail de groupe

### 3.1 Répartition

- Répartir par **parties du document et par rôles transverses** (responsable de la bibliographie, de la mise en forme, de la cohérence des chiffres, de la relecture finale), pas seulement par chapitres : sinon personne ne garantit l'ensemble.
- Écrire la répartition dès le cadrage, avec échéances, dans un tableau partagé. Le risque de « paresse sociale » (moindre effort quand la contribution individuelle n'est pas visible) baisse quand chaque contribution est identifiable et évaluée [Karau & Williams 1993, N2].
- Un seul **gabarit** et une seule **bibliothèque Zotero partagée** (groupe) pour tout le monde dès le début : fusionner cinq mises en forme et cinq bibliographies la veille du dépôt coûte plus cher que tout le reste.

### 3.2 Traçabilité individuelle des contributions

Certaines écoles notent individuellement ou demandent une déclaration des contributions. Même sans exigence, la tenir :

| Membre | Rôles (taxonomie CRediT) | Parties rédigées | Parties relues | Preuves |
| --- | --- | --- | --- | --- |
| Membre A | Conceptualisation, rédaction de l'ébauche, analyse | §2, §4.1 | §3 | Historique des versions, commits |
| Membre B | Recherche documentaire, gestion des données, visualisation | §3, figures 1–4 | §2 | Bibliothèque Zotero partagée, journal de recherche |

La taxonomie CRediT (14 rôles : conceptualisation, méthodologie, logiciel, validation, analyse formelle, investigation, ressources, gestion des données, rédaction de l'ébauche, rédaction relecture et édition, visualisation, supervision, administration du projet, obtention du financement) donne un vocabulaire commun pour dire qui a fait quoi [Brand et al. 2015 ; ANSI/NISO Z39.104-2022, N4].

Sources de preuve : historique des versions du document partagé, commits Git, journal de recherche, comptes rendus de réunion datés. L'IA qui aide un membre du groupe le note dans la déclaration commune (fiche `06` §4), avec le nom du membre concerné.

### 3.3 Cohérence finale

Avant le dépôt, une seule personne relit **tout** le document d'un trait : ton, terminologie, chiffres identiques d'une partie à l'autre, renvois entre parties, bibliographie unique. Les chiffres viennent d'une **seule source** (tableur ou notebook commun), jamais recopiés à la main dans chaque partie.

## 4. Préparer la défense individuelle et la soutenance

- **Chaque membre doit pouvoir défendre tout le document**, pas seulement sa partie : le jury interroge souvent sur la partie d'un autre pour vérifier l'appropriation.
- Préparer une **liste de questions probables** (une dizaine par partie) : limites de la méthode, choix écartés, chiffre le plus fragile, source la plus contestable, ce qu'on referait autrement. Chaque membre répond par écrit à toutes, puis on croise.
- Pour chaque affirmation clé, savoir dire **d'où vient le chiffre** et son statut (observé, simulé, supposé : fiche `06` §5).
- Être prêt à expliquer **ce que l'IA a fait et n'a pas fait** (fiche `06` §4) : la question est désormais fréquente.
- Répétition croisée : chaque membre présente une partie qu'il n'a pas écrite, les autres jouent le jury.
- La présentation elle-même (fil assertion-preuve, diapos, chronométrage par intervenant, annexes pour les questions) se construit avec le skill `presentation-html`. Les figures du mémoire se redessinent pour la scène (`presentation-html/references/00-narration-structure.md` §5b).

## 5. Critères de recette

| Critère | Méthode |
| --- | --- |
| Chaque retour reçu a une ligne et un statut | Tableau de suivi |
| Aucun commentaire Word restant dans la version envoyée | Script de la fiche `04` (P4) |
| Chaque version envoyée est archivée et datée | Dossier des versions ou étiquettes Git |
| En groupe : répartition et contributions écrites | Tableau §3.2 |
| Chaque membre a répondu à la liste de questions probables | Document de préparation |

## 6. Sources

- ANSI/NISO. (2022). *CRediT, Contributor Roles Taxonomy* (ANSI/NISO Z39.104-2022). National Information Standards Organization. [N4]
- Brand, A., Allen, L., Altman, M., Hlava, M. et Scott, J. (2015). Beyond authorship: Attribution, contribution, collaboration, and credit. *Learned Publishing*, *28*(2), 151‑155. https://doi.org/10.1087/20150211 [N4]
- Karau, S. J. et Williams, K. D. (1993). Social loafing: A meta-analytic review and theoretical integration. *Journal of Personality and Social Psychology*, *65*(4), 681‑706. https://doi.org/10.1037/0022-3514.65.4.681 [N2]
