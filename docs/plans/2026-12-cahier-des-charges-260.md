# Cahier des charges : tableau de consolidation (#260)

21 décembre 2026. **Validé par le responsable le 21 décembre 2026, lots 1 à 4 appliqués.** Reste le lot 5 : jouer les cas `CDC-1` à `CDC-8` avant et après. Les numéros de ligne ci-dessous désignent la version `d1374f0`, avant modification.

Abréviations des preuves (`fichier:ligne`) :

| Code | Fichier |
| --- | --- |
| PSD, PSD-00 à 04 | `skills/product-spec-docs/SKILL.md`, puis ses fiches `references/00` à `04` |
| PDV, PDV-02, 03, 07, 08 | `skills/project-discovery-validation/SKILL.md`, puis ses fiches |
| ORC, ORC-spec, ORC-lot, ORC-relais | `skills/orchestrateur/SKILL.md`, puis `format-spec`, `format-lot`, `relais` |
| P01 | `skills/start-here/assets/portes/01-cadrage-cahier-des-charges.md` |
| SH | `skills/start-here/SKILL.md` |

## 1. En bref

- Le fond est bon : hiérarchie des sources, statuts, règles avec contre-exemple, cas limites, anti-complaisance. On le garde.
- Le problème est la forme : les fiches montrent **un projet d'exemple rempli** au lieu d'un gabarit à remplir, et plusieurs formats existent en double.
- Il manque un vrai gabarit réutilisable : aucun des trois skills n'en livre un pour le brief, l'exigence, la story ou le changement de spécification.
- Aucune nouvelle skill. `product-spec-docs` porte le modèle, les autres y renvoient.

## 2. Le tableau

### À garder

| Élément | Preuve | Pourquoi |
| --- | --- | --- |
| Hiérarchie des sources en cas de conflit | PSD-00:29 | Tranche sans redemander |
| Quatre statuts de décision | PSD-00:49 | Empêche de changer une décision en silence |
| Textes du propriétaire verrouillés | PSD:49 | Déjà demandé par le propriétaire |
| Règle métier avec exemple chiffré et contre-exemple | PSD-02:15 | Directement testable |
| Huit catégories de cas limites | PSD-02:230 | Bonne couverture, à appliquer si pertinent |
| Contre-argument et version plus simple | PDV:53 | Évite de coder l'inutile |
| Terrain distinct de la simulation IA | PDV-08:12 | Exigence de #260 déjà remplie |
| Fiche DÉCISION avec recommandation | ORC-relais:40 | Format clair, à prendre comme modèle unique |
| Lots contrôlés par script | ORC-lot:6 | Seul format réellement vérifié |

### À fusionner

| Élément | Preuve | Constat | Proposition |
| --- | --- | --- | --- |
| Deux formats de lot | PSD-04:15, ORC-lot:6 | Deux gabarits, un seul contrôlé | Garder celui de l'`orchestrateur` ; PSD-04 y renvoie et garde « prêt » et « terminé » |
| Découpage du lot | PSD-04:13, ORC:65 | **Contradiction** : tranche complète (écran, logique, données, tests) contre « un lot = un skill » | Voir décision A |
| Trois formes de verdict par fonctionnalité | PDV:81, PDV-02:326, PDV-07:109 | Quatre verdicts, puis GO / NO-GO, puis un prompt à part | Garder les quatre verdicts ; la fiche exécutive les reprend |
| Brief d'une page et vision du « 00 » | ORC-spec:3, PSD-00:19 | Même information écrite deux fois | Un seul brief ; `spec.md` en est l'extrait |
| Contrôles qualité répétés | PSD-00:73, PSD-01:222, PSD-02:241, P01:40 | Quatre listes qui se recopient et divergent | La porte 01 devient la seule liste ; les fiches expliquent, elles ne recontrôlent pas |
| Statuts des décisions techniques | PSD-03:35, PSD-00:49 | Deux vocabulaires (Accepté / VERROUILLÉ) | Table de correspondance, sans renommer les anciens ADR |

### À simplifier

| Élément | Preuve | Constat | Proposition |
| --- | --- | --- | --- |
| Trois scénarios par story | PSD:74, PSD-01:72, P01:69 | Quota fixe, même pour une story triviale | Couvrir les cas à risque : nominal, puis échecs et variantes plausibles |
| Trois éléments hors périmètre | PSD-00:75, P01:59 | Quota qui pousse à inventer | Au moins une limite utile, davantage si le risque le demande |
| Tout étiqueté à 100 % | PSD-00:79, P01:46 | Lourd sur un petit projet | Étiqueter décisions, règles et exigences seulement |
| Questions ouvertes | PSD-00:55, PSD-00:81 | Reste d'avant l'alignement : toute question bloque | Reprendre « bloquante ou non » de P01:47 |
| Kano, RICE et MoSCoW enchaînés | PDV-03:159, PDV-03:163, PDV-02:281 | Score dit « objectif » alors qu'il repose souvent sur des estimations | MoSCoW par défaut ; RICE seulement avec des données réelles |
| Exigences de qualité | PSD-02:108, PSD-02:109 | 99,9 %, Datadog, chiffrement et audits imposés à tous, contraires au profil à 0 € | Tableau vide à remplir, avec exemples marqués « exemple » |
| Porte réservée aux sites web | P01:4 | Ne couvre ni module, ni dashboard, ni application | Trois niveaux : correction, module, produit ; contrôles liés au web conditionnels |
| Interdiction de coder avant la porte | P01:4 | Bloque le prototype que #260 autorise | Prototype et essai technique permis, jamais mis en production |

### À corriger

| Élément | Preuve | Constat | Proposition |
| --- | --- | --- | --- |
| Mesure FID | PSD-02:107 | N'est plus un Core Web Vital, remplacée par INP | INP ≤ 200 ms, comme dans `qa-perf-observability` |
| Fuseau « UTC-5 Tokyo » | PSD-02:238 | Faux : Tokyo est à UTC+9 | Corriger l'exemple |
| « modèle JTBD (En tant que…) » | PSD-04:53 | Confond story et Job-To-Be-Done | Nommer chaque format correctement |
| Persona dit « Administrateur Sévère » | PSD-01:17 | Traduction maladroite ; provenance terrain inventée (ligne 19) | Remplacé par un gabarit vide |
| ISO/IEC 25010 | PSD-02:103 | Édition non précisée ; celle de 2011 est remplacée par celle de 2023 | Citer 2023 et vérifier les noms des catégories |
| Blocs de texte mal fermés | PSD-01:173, PSD-01:226 | Le titre de la section 4 et toute la fin de la fiche s'affichent comme du code | Réparer |

### À retirer (ton accord est nécessaire)

| Élément | Preuve | Pourquoi | Remplacé par |
| --- | --- | --- | --- |
| Code de mise en forme Google Docs | PSD-01:228 | Reste d'export, environ 75 lignes inutiles à lire pour l'IA | Rien |
| Liste de couleurs recopiée après le tableau des labels | PSD-04:139 | Doublon du tableau juste au-dessus | Rien |
| Personas Thomas, Élodie, Marc et leurs stories | PSD-01:17, PSD-01:53 | Risque d'être recopiés dans un vrai projet | Gabarit vide et un exemple court marqué « fictif » |
| Règles RM-01 à RM-05 présentées comme celles du projet | PSD-02:11, PSD-02:276 | La fiche demande même de les tester | Deux exemples marqués « fictif » |
| Noms « Skill 0 » à « Skill 4 » | PSD:84, PSD-00:7 | Ancienne numérotation, incompréhensible à l'installation | Le vrai nom de chaque skill |

## 3. Ton modèle en dix sections : ce qui existe

| Section de #260 | État | Où | Ce qui manque |
| --- | --- | --- | --- |
| 1. Métadonnées | Partiel | PSD-00:25 | Version, responsable, historique dans un gabarit |
| 2. Brief court | Partiel | ORC-spec:5 | Problème, valeur, limites ; version hors site web |
| 3. Besoins et preuves | Présent, dispersé | PDV-08:12, PDV-02:318 | Une table qui sépare propriétaire et utilisateurs |
| 4. Exigences | **Manque** | PSD-00:83 | Fiche d'exigence avec identifiant, source, priorité, critère |
| 5. Parcours et écrans | Partiel | P01:67 | Contrat de page : objectif, action, états, liens (#244) |
| 6. Données et droits | Présent | PSD-02:113, P01:89 | Table des droits par rôle |
| 7. Qualité | À corriger | PSD-02:105 | Seuils choisis par projet, avec protocole |
| 8. Mesure | Présent ailleurs | `ux-dataviz-admin` fiche 11 | Un renvoi, sans copie |
| 9. Validation | Partiel | PSD-04:73, P01:132 | Fiche de changement (« delta-spec ») |
| 10. Livraison | Présent | ORC:39 | Rien, déjà chez l'`orchestrateur` |

**Identifiants.** Déjà employés : `US`, `RM`, `LOT`, `ADR`, `KPI`. Je propose d'ajouter seulement `EX` (exigence, fonctionnelle ou de qualité) et `AC` (critère). `BR`, `FR`, `NFR`, `DEC` et `TEST` doubleraient `RM`, `EX`, `ADR` et le nom du fichier de test.

**Questions.** Garder le plafond de trois (SH:102), mais les poser une par une avec une recommandation. L'idée vient d'`interview-me` d'Addy Osmani (licence MIT vérifiée), sans son pourcentage de confiance, que #260 refuse.

**Statuts de contrôle.** `porte.py` connaît vert, rouge, non vérifiable et sans objet. Il manque « différé avec échéance ». Un point critique différé continuerait de bloquer.

## 4. Lots proposés

| Lot | Contenu | Fichiers principaux | Terminé quand |
| --- | --- | --- | --- |
| 1. Nettoyer | Corrections et retraits du tableau | PSD-00 à 04, noms « Skill N » | Contrôles verts, aucune règle utile perdue (comparaison avant / après) |
| 2. Gabarits | Brief, exigence, story, contrat de page, fiche de changement | `product-spec-docs/assets/gabarits/` | Chaque gabarit tient sur une page et a un exemple fictif |
| 3. Une seule liste | Trois niveaux, statut « différé », quotas remplacés | P01 (source `docs/atelier-open-claude/checklists/`), `porte.py` et ses tests | Tests verts, plus de liste concurrente |
| 4. Raccords | Renvois entre les quatre skills, priorisation allégée | `SKILL.md` des quatre, PDV-02, PDV-03 | Chaque information n'a qu'un propriétaire |
| 5. Éprouver | Trois cas fictifs (correction, module dashboard, produit), puis droits sensibles, contradiction, changement de périmètre, reprise, utilisateur absent | `evals/cases/` | Avant / après mesuré : questions inutiles, couverture, tokens |

Les lots 1 à 4 se suivent, car ils touchent les mêmes fichiers. Pour comparer avant et après, les cas du lot 5 sont **écrits et joués une première fois avant le lot 1**. Les jouer consomme du quota : accord demandé à ce moment-là. Aujourd'hui, `product-spec-docs` n'a qu'un seul cas automatisé (`TR-22`).

Contrôles à chaque lot : `python scripts/check_skills.py --fix`, puis `python scripts/check_skills.py --strict --budget`, `python scripts/run_local_checks.py`.

## 5. Décisions à prendre

**A. Comment découper un lot ?** Je recommande : la **story** est la tranche complète, et elle se découpe en lots d'un seul skill, le dernier vérifiant l'ensemble. On garde le contrôle automatique et les petits modèles. L'autre choix, un lot complet à plusieurs skills, demande un modèle fort et des lots plus gros.

**B. Retirer les exemples remplis ?** Je recommande oui, en gardant deux exemples courts marqués « fictif ». Git conserve l'ancien texte.

**C. Ajouter seulement `EX` et `AC` ?** Je recommande oui : moins de sigles à retenir, et rien à renommer.

Sans réponse détaillée, un simple « ok » vaut accord sur les trois recommandations.

## 6. Sources vérifiées le 21 décembre 2026

| Source | Vérifié | Limite |
| --- | --- | --- |
| [ISO/IEC/IEEE 29148:2018](https://ieeexplore.ieee.org/document/8559686) | Édition active d'après IEEE Xplore ; [neuf qualités d'une exigence](https://arxiv.org/pdf/2611.36969) selon une source secondaire | Texte payant non lu, page ISO inaccessible |
| [ISO/IEC 25010:2023](https://www.iso.org/standard/78176.html) | Remplace 2011, neuf caractéristiques | Noms des caractéristiques non confirmés |
| [ISO 9241-210:2019](https://www.iso.org/standard/77520.html) | Confirmée en 2025 | Résumé seulement |
| INVEST, [Bill Wake, 2003](https://xp123.com/tag/stories/page/3/) | Auteur et date | Article d'origine non lu ; PSD-01:27 ne cite pas Wake |
| BDD, [Dan North](https://dannorth.net/introducing-bdd/), [chronologie Agile Alliance](https://agilealliance.org/?p=5003122) | Auteur et date via la chronologie | Article d'origine non lu |
| [Example Mapping](https://cucumber.io/blog/bdd/example-mapping-introduction/) | Règles, exemples et questions par story | Page lue par extraits |
| [SWEBOK V4.0](https://www.computer.org/education/bodies-of-knowledge/software-engineering) | Version et 18 domaines | Guide non lu |
| [BABOK](https://www.iiba.org/career-resources/a-business-analysis-professionals-foundation-for-success/babok/), [IREB](https://cpre.ireb.org/en/downloads-and-resources/downloads) | Existence des documents | Contenu non lu : ne pas les citer comme appui |
| [FID remplacée par INP](https://web.dev/articles/fid) | Oui, fin de prise en charge le 9 septembre 2024 | Aucune |
| [`interview-me`](https://github.com/addyosmani/agent-skills) | Licence MIT, méthode lue en partie | Idée reformulée, aucun texte repris |

**Non fait** : Context7 (fonctionnement, versions, sécurité), test avec de vraies personnes, mesure de tokens avant / après. Aucune conformité à une norme n'est revendiquée.
