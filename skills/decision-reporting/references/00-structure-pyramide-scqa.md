# 00 — Structure : la conclusion d'abord

Statut : référentiel Rapports pour décideurs · Skill : decision-reporting. Sources au §7.

## 1. Fondements

| Principe | Ce qu'il impose | Source | Niveau |
| --- | --- | --- | --- |
| Réponse d'abord (« bottom line up front ») | La conclusion et la demande dans les premières lignes, le détail ensuite | US Army, AR 25-50 *Preparing and Managing Correspondence* | [N4] |
| Principe de la pyramide | Une idée-sommet, soutenue par des groupes d'arguments, eux-mêmes soutenus par des faits ; chaque niveau résume celui du dessous | Minto, *The Pyramid Principle*, 1987 (réédité) | [N3] |
| SCQA | L'introduction raconte une situation connue, une complication, la question qu'elle pose, puis donne la réponse | Minto, même ouvrage | [N3] |
| Lecture en balayage | Sur écran, le lecteur lit le début des titres et des paragraphes, puis saute ; ce qui n'est pas en tête est souvent manqué | Nielsen 2006 ; Pernice 2017 (NN/g) | [N3] |
| Les puces cachent la hiérarchie | Une liste à puces met au même niveau une cause, un détail et une conclusion ; le lecteur ne voit plus ce qui compte | Tufte 2006 ; rapport CAIB 2003 (vol. 1, analyse d'une diapo d'ingénierie) | [N3] |
| Un texte suivi oblige à penser | Remplacer les diapos par un mémo narratif de quelques pages lu en début de réunion | Bryar & Carr 2021 (pratique Amazon) | [N5] |
| Langage clair | Le lecteur trouve ce dont il a besoin, le comprend et peut s'en servir | ISO 24495-1:2023 | [N1, norme volontaire] |

## 2. Avant d'écrire : la fiche lecteur

Une ligne par lecteur. Un document qui sert deux publics (direction et équipe technique) a deux fiches, et souvent deux documents.

| Rubrique | Exemple |
| --- | --- |
| Qui lit, son rôle, son niveau technique | Directrice des opérations, non technique |
| Ce qu'il sait déjà | Le projet existe, son budget initial |
| Décision attendue (une phrase) | « Valider 40 k€ pour un pilote de 12 semaines sur deux sites » |
| Objections probables | « Pourquoi maintenant ? », « Qui porte le travail ? », « Et si ça rate ? » |
| Liste noire et mots à définir | Interdits : API, refactor, dette technique, backlog ; à définir : « pilote » |
| Temps de lecture réaliste | 2 minutes avant la réunion, 30 secondes en réunion |
| Canal | Imprimé, PDF joint à un courriel, lu sur téléphone |

Sans réponse sur l'une des rubriques, écrire l'hypothèse retenue et la marquer `[N6] À CONFIRMER`.

## 3. La pyramide en pratique

Les exemples de cette fiche (projet Atlas, entrepôts, montants) sont **fictifs**.

1. **Le sommet** : une phrase complète qui répond à la question du lecteur. Elle contient un verbe d'action et, s'il y en a, un montant et une date.
   - Faible : « Point sur le projet Atlas ».
   - Juste : « Lancer le pilote Atlas le 6 janvier sur deux sites, pour 38 à 46 k€ ; sans décision avant le 15 décembre, l'équipe est réaffectée. »
2. **Les arguments** : trois au plus, qui répondent chacun à « pourquoi ? » ou « comment ? » posé au sommet. Ils sont de même nature (trois raisons, ou trois étapes, pas un mélange).
3. **Les preuves** : sous chaque argument, les chiffres et les faits qui le soutiennent, avec leur statut (fiche `02`).
4. **Test de cohérence** : lire seulement les titres, de haut en bas. Ils doivent former un raisonnement complet. Si un titre ne dit rien (« Contexte », « Analyse »), il est à réécrire.

Règle des groupes : de 2 à 5 éléments par niveau (trois au plus pour les arguments placés sous le sommet), triés par importance pour le lecteur, pas par ordre chronologique du travail [Minto, N3].

## 4. SCQA : une introduction de quatre phrases

| Temps | Rôle | Exemple |
| --- | --- | --- |
| Situation | Ce que le lecteur sait et accepte déjà | « Les deux entrepôts traitent 1 200 commandes par jour avec le même outil depuis 2019. » |
| Complication | Ce qui a changé et crée un problème | « L'éditeur arrête la maintenance en juin 2027 ; les incidents ont doublé en six mois (observé). » |
| Question | Celle que le lecteur se pose (souvent implicite) | « Faut-il remplacer l'outil, et quand ? » |
| Réponse | Le sommet de la pyramide | « Oui : lancer un pilote de 12 semaines en janvier, pour 38 à 46 k€. » |

Variante pour un lecteur pressé ou hostile : **réponse d'abord**, puis situation et complication en une phrase chacune (ordre RSC). La question reste souvent implicite.

## 5. Titres et paragraphes

- **Un titre affirme** : il dit ce que le lecteur doit retenir de la section, pas son sujet. « Le statu quo coûte 9 à 14 k€ par mois » plutôt que « Analyse des coûts ».
- **Un message par paragraphe**, annoncé par sa première phrase. Les phrases suivantes la prouvent ou la précisent. Un lecteur qui ne lit que les premières phrases a l'essentiel.
- **Paragraphes courts** : 3 à 5 phrases. Au-delà, il y a probablement deux messages.
- **Puces seulement pour une vraie liste** (étapes, éléments parallèles de même nature), jamais pour découper un raisonnement. Une liste de plus de cinq puces se regroupe sous des intertitres.
- **Les annexes portent le détail** : méthode, calculs, tableaux complets, sources. Le corps les cite (« annexe B ») au lieu de les recopier.

## 6. Le test des 30 secondes

Le critère de réussite de tout le skill [N5, choix de la suite]. Donner le document à un lecteur qui ne le connaît pas (ou à soi-même après une pause), lancer un chrono de 30 secondes, puis lui demander :

1. Quelle décision vous demande-t-on ?
2. Combien coûte-t-elle (et ce que coûte de ne rien faire) ?
3. Pour quand faut-il décider ?

Trois bonnes réponses : réussi. Une seule erreur : remonter l'information manquante dans le bloc « Décision demandée » ou dans le titre. Sans lecteur disponible, l'assistant fait le test « Simulé » : il lit seulement le titre, le bloc de décision et la première phrase de chaque section, et note s'il peut répondre aux trois questions ; il le signale comme Simulé dans le compte rendu, jamais comme Exécuté.

## 7. Sources

- Minto, B. (1987, éditions révisées 2009). *The Pyramid Principle: Logic in Writing and Thinking*. Pearson / FT Prentice Hall.
- Department of the Army (2020). *Army Regulation 25-50, Preparing and Managing Correspondence*. Rubrique sur l'écriture « bottom line up front ».
- Nielsen, J. (2006). *F-Shaped Pattern For Reading Web Content*. Nielsen Norman Group ; Pernice, K. (2017). *F-Shaped Pattern of Reading on the Web: Misunderstood, But Still Relevant*. NN/g.
- Tufte, E. R. (2006). *The Cognitive Style of PowerPoint: Pitching Out Corrupts Within* (2e éd.). Graphics Press.
- Columbia Accident Investigation Board (2003). *Report, Volume I*, chapitre 7 (encadré sur la diapo d'analyse des impacts de débris).
- Bryar, C. & Carr, B. (2021). *Working Backwards*. St. Martin's Press (chapitre sur les mémos narratifs de six pages).
- ISO 24495-1:2023. *Plain language — Part 1: Governing principles and guidelines*.
