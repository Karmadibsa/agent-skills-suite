# 01 — Formats prêts à l'emploi

Statut : référentiel Rapports pour décideurs · Skill : decision-reporting. Sources au §6.

Quatre formats couvrent la plupart des demandes. Les noms, chiffres et situations des exemples sont **fictifs**. Choisir avant d'écrire :

| Le lecteur doit… | Format | Longueur |
| --- | --- | --- |
| Comprendre une situation et savoir quoi en penser | Note de synthèse (§1) | 1 page |
| Choisir entre plusieurs options et engager un budget | Mémo de décision (§2) | 1 page, annexes à part |
| Suivre un projet et réagir aux alertes | Rapport d'avancement (§3) | 1 page par période |
| Comprendre un rapport technique ou un audit sans le lire | Version direction (§4) | 1 page, rapport complet en annexe |

Dans les modèles, les crochets `[…]` sont à remplir ; une rubrique sans contenu s'écrit « sans objet » ou « à confirmer », elle ne disparaît pas en silence.

## 1. Note de synthèse d'une page

```markdown
# [Titre-assertion : la conclusion en une phrase, avec un chiffre si possible]

**En bref.** [La réponse, en deux phrases au plus. Ce que le lecteur doit retenir ou faire.]

**Ce qu'il faut retenir**
1. [Argument 1, phrase complète] — [preuve chiffrée, statut, source]
2. [Argument 2]
3. [Argument 3]

**Ce qui reste incertain.** [Ce qu'on ne sait pas encore, et quand on le saura.]

**Prochaine étape.** [Qui fait quoi, pour quand.]

Sources et méthode : annexe [X]. Rédigé le [date] par [nom]. Chiffres : observé (O), simulé (S), supposé (H).
```

## 2. Mémo de décision

Le format le plus exigeant. Les rubriques suivent l'ordre de lecture d'un décideur : quoi, combien, pourquoi, et sinon quoi.

```markdown
# [Titre-assertion : la recommandation, avec coût et échéance]

> **Décision demandée**
> Qui décide : [nom ou instance] · Quoi : [action précise] · Quand : avant le [date]
> Coût : [bas–haut] (central [x]) · Statu quo : [coût de ne rien faire, même unité et même période]
> Critère d'arrêt : [mesure, seuil, date — ex. « bilan à 12 semaines ; on arrête si les retards ne baissent pas de 20 % »]

## Contexte (SCQA, 4 phrases)
[Situation. Complication. Question. Réponse.]

## Options comparées
| | Statu quo | Option A | Option B (recommandée) |
| --- | --- | --- | --- |
| Coût (fourchette, période) | | | |
| Bénéfice attendu (mesurable) | | | |
| Principal risque (probabilité en mots, impact) | | | |
| Délai avant premier résultat | | | |
| Réversible ? | | | |

## Pourquoi l'option B
[Trois arguments au plus, un paragraphe chacun, première phrase = le message.]

## Risques et parades
| Risque | Probabilité | Impact | Parade | Responsable |
| --- | --- | --- | --- | --- |

## Ce qui ferait changer la recommandation
[La condition précise : « si le coût dépasse 60 k€ » ou « si le site 2 refuse le pilote ».]

Annexes : [A — calculs ; B — détail des options ; C — sources].
```

Règles du mémo :

- **Trois options au plus, dont le statu quo** : au-delà, la comparaison devient difficile. Une option écartée d'emblée va en annexe avec une ligne de justification [N3 Green Book ; N5].
- **Même unité, même période** pour tous les coûts du tableau (k€ sur 12 mois, par exemple). Distinguer coût unique et coût récurrent.
- **Réversibilité** écrite : une décision qu'on peut annuler à faible coût se prend plus vite qu'une décision définitive [N5].
- **Pré-mortem** avant de figer la rubrique « Risques » : « Nous sommes dans un an, le projet a échoué. Pourquoi ? » Les réponses alimentent le tableau [Klein 2007, N3].
- **Des phrases, pas des puces**, dans « Pourquoi l'option B » : un plan écrit comme un récit (situation, enjeu, réponse) oblige à expliciter les liens de cause que les puces sautent [Shaw, Brown & Bromiley 1998, N3].
- **Biais du rédacteur** : celui qui recommande a souvent porté l'option. Le dire, et vérifier que les autres options ont été chiffrées avec le même soin [Kahneman, Lovallo & Sibony 2011, N3].

## 3. Rapport d'avancement vert / orange / rouge

Un rapport périodique (hebdomadaire, mensuel) inspiré du « highlight report » de PRINCE2 [N4]. Il commence par les alertes, pas par les réussites.

```markdown
# [Titre-assertion : l'état global en une phrase — ex. « Deux chantiers sur cinq en retard ; la mise en service reste tenable si le recrutement est validé vendredi »]

Période : [du … au …] · Statut global : [Vert / Orange / Rouge] (inchangé / ↑ / ↓ depuis le dernier rapport)

## Alertes (ce qui demande une action de votre part)
1. [Chantier] — [problème] — **Ce qu'il faut** : [décision, ressource, arbitrage] avant le [date].

## État par chantier
| Chantier | Statut | Évolution | Fait sur la période | Prochaine étape | Échéance |
| --- | --- | --- | --- | --- | --- |
| [nom] | Rouge | ↓ | | | |

## Budget et calendrier
Consommé : [x] sur [y] ([z] %) · Reste à faire estimé : [bas–haut] · Fin prévue : [date] (prévue au départ : [date]).

## Décisions prises depuis le dernier rapport
[Liste courte, avec date et décideur.]
```

Définition des statuts, à écrire une fois en tête du projet et à ne plus changer [N4] :

| Statut | Signification | Ce qu'on attend du lecteur |
| --- | --- | --- |
| **Vert** | Dans les tolérances de délai, de coût et de périmètre | Rien |
| **Orange** | Hors tolérance probable, l'équipe a un plan pour revenir | Être informé ; surveiller l'échéance indiquée |
| **Rouge** | Hors tolérance, l'équipe ne peut pas revenir seule | Décider ou fournir une ressource (écrit dans « Alertes ») |

Règles :

- **Le statut est écrit en toutes lettres**, la couleur ne fait que le doubler [N1 WCAG 1.4.1]. Une flèche dit l'évolution depuis le rapport précédent.
- **Pas de « pastèque »** (vert dehors, rouge dedans) : un chantier en retard sur son jalon est orange même si l'équipe « pense rattraper ». Un orange qui dure trois périodes devient rouge ou change de plan [N5].
- **Un rouge a toujours une alerte** avec ce qu'il faut pour revenir au vert ; une alerte sans demande n'est pas une alerte.

## 4. Version direction d'un rapport technique ou d'un audit

Le rapport technique (par exemple celui de `full-project-audit`) reste la source ; la version direction le traduit sans rien inventer. Chaque ligne renvoie à l'identifiant du constat d'origine.

### 4.1 Traduire la gravité en risque métier

| Gravité technique | Traduction pour la direction | Formulation type |
| --- | --- | --- |
| **P0** (critique, bloque le déploiement) | Risque immédiat : fuite de données, arrêt du service, sanction légale | « Tant que ce point n'est pas corrigé, nous ne pouvons pas mettre en ligne sans exposer [quoi] » |
| **P1** (majeur, à corriger avant le jalon) | Risque sur la fonction clé ou la conformité au prochain jalon | « Sans correction avant [date], [fonction] ne marchera pas pour [qui] » |
| **P2** (mineur, lot de maintenance) | Coût caché qui grossit : maintenance plus lente, plus chère | Regroupé : « [n] points ralentissent les évolutions ; à traiter dans le budget de maintenance » |
| **P3** (suggestion) | Opportunité, pas un risque | Une ligne au plus, ou annexe |

Pour chaque P0 et P1, une ligne du tableau suivant, sans jargon (fiche `03`) :

| Réf. | Ce qui peut arriver (en clair) | Qui est touché | Probabilité (en mots) | Coût d'une correction (fourchette) | Décision demandée |
| --- | --- | --- | --- | --- | --- |
| AUD-03 | Les mots de passe des clients peuvent être lus par un tiers | 4 200 clients (observé) | Probable si rien n'est fait | 2 à 4 jours de développement (supposé) | Bloquer la mise en ligne jusqu'à correction |

La probabilité se dit avec l'échelle de la fiche `02` §3 ; la gravité vient du rapport (« Lu dans le code », « Exécuté ») et garde son statut de vérification.

### 4.2 Modèle

```markdown
# [Titre-assertion : « Le produit peut être mis en ligne en mars si deux failles sont corrigées d'ici fin janvier »]

> **Décision demandée** : [qui, quoi, quand, coût, critère]

## Ce que l'audit a trouvé
[n] points critiques (P0), [n] majeurs (P1). [Une phrase sur l'état général, honnête.]

## Les risques qui demandent une décision
[Tableau §4.1, P0 puis P1.]

## Ce qui peut attendre
[P2 regroupés en une ou deux phrases avec le coût de maintenance associé ; P3 renvoyés en annexe.]

## Ce que l'audit n'a pas vérifié
[Lignes « Non fait » du rapport, en clair. Ne jamais les omettre.]

Rapport complet : [lien], [date]. Gravités P0–P3 définies dans le rapport source.
```

## 5. Critères de recette des formats

| Critère | Méthode |
| --- | --- |
| Le bloc « Décision demandée » contient qui, quoi, quand, coût et critère d'arrêt | Lecture |
| Le statu quo est chiffré dans la même unité que les options | Lecture du tableau |
| Chaque statut vert / orange / rouge est écrit en mots et défini une fois | Lecture |
| Chaque rouge a son alerte avec une demande | Lecture |
| Chaque ligne de la version direction renvoie à un identifiant du rapport source | Rapprochement des identifiants |
| Les points non vérifiés de l'audit figurent dans la version direction | Rapprochement avec les lignes « Non fait » du rapport |

## 6. Sources

- HM Treasury (2022). *The Green Book: Central Government Guidance on Appraisal and Evaluation*. Exigence d'une option « business as usual » comme référence.
- AXELOS (2017). *Managing Successful Projects with PRINCE2*, 6e éd. Produits de gestion « Highlight Report » et « Exception Report », tolérances. Une 7e édition (2023, PeopleCert) existe ; son manuel n'a pas été consulté. Des sources secondaires indiquent que ces deux rapports y sont maintenus [N6].
- Klein, G. (2007). « Performing a Project Premortem ». *Harvard Business Review*, septembre 2007.
- Kahneman, D., Lovallo, D. & Sibony, O. (2011). « Before You Make That Big Decision… ». *Harvard Business Review*, juin 2011.
- Shaw, G., Brown, R. & Bromiley, P. (1998). « Strategic Stories: How 3M Is Rewriting Business Planning ». *Harvard Business Review*, mai–juin 1998.
- Pour P0–P3 : `full-project-audit/references/00-methodologie-audit-gravite.md`.
