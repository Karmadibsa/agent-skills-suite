# 00 — Index, Hiérarchie des Sources & Statuts de Décision (`product-spec-docs`)

Statut : Référentiel Cahier des Charges & Documentation Dev V1.0 · Repère : ISO/IEC/IEEE 29148:2018, texte non consulté, aucune conformité revendiquée.

## 1. Mission du skill `product-spec-docs`

Ce référentiel transforme les décisions validées en phase de Discovery (skill `project-discovery-validation`) en un cahier des charges exécutable, non ambigu et maintenable sur le long terme. Gabarits à copier : `assets/gabarits/` (`brief.md`, `exigence.md`, `story.md`, `page.md`, `changement.md`). N'utiliser que ceux qui servent : une correction n'a pas besoin de dossier.

Il empêche deux dérives majeures au sein des projets d'ingénierie logicielle :

- La dérive silencieuse des IA : Une IA (ou un intervenant humain) qui modifie une règle métier ou une architecture en cours de route parce qu'elle n'a pas consulté la décision précédente.

- La confusion entre fait verrouillé et idée en l'air : Traiter une simple piste exploratoire comme une contrainte définitive (ou inversement, ignorer une décision structurante).

## 2. Le point d'entrée unique (00 — LIRE EN PREMIER)

Un dossier de spécification de produit s'ouvre sur un document maître intitulé « 00 — LIRE EN PREMIER ». Il contient :

- Le brief d'une page (`assets/gabarits/brief.md`), source unique reprise par `spec.md` de l'`orchestrateur` : ce qu'est le produit et, aussi clairement, ce qu'il n'est pas (périmètre négatif).

- L'ordre de lecture : ce qu'une IA ou une personne qui arrive lit, et dans quel ordre.

- La hiérarchie des sources : la règle d'arbitrage quand deux fichiers se contredisent.

- L'état courant du projet : Le jalon actif (articulé aux Gates 0 à 4 du skill `project-discovery-validation` pour le passage en phase Discovery/Développement), les dernières décisions verrouillées, et les parties qui ne se modifient pas sans fiche de changement.

## 3. Hiérarchie des sources (résolution des conflits)

Quand des documents du projet se contredisent, appliquer l'ordre d'autorité ci-dessous, du plus fort au plus faible.

Il arbitre entre documents du projet, pas avec la loi : une obligation légale ou de sécurité [N1] contredite par une règle du cahier des charges se signale et la règle se corrige.

Articulation entre Hiérarchie des Sources et Statuts de Décision : Les statuts de décision (Section 4) s'appliquent de manière transversale sur toute la hiérarchie. Un élément portant le statut [VERROUILLÉ] prime systématiquement sur tout élément [PROPOSÉ], [À TESTER] ou [OUVERT], quel que soit le rang du document source. En outre, un carnet de décisions d'architecture (ADR) tagué [VERROUILLÉ] encadre strictement la conception technique et les choix technologiques, mais ne peut en aucun cas contredire ou altérer une règle métier elle-même taguée [VERROUILLÉ] dans le cahier des charges fonctionnel.

- Cahier des charges fonctionnel & Règles métier verrouillées : Source de vérité produit absolue (spécifie strictement ce que le système doit faire et ne doit pas faire).

- Carnet de Décisions d'Architecture (ADR - Architecture Decision Records) : Source de vérité sur les choix techniques, les choix technologiques et les structures d'infrastructure actés.

- Modèle de données & Contrats d'API : Source de vérité sur la structure des entités, la persistance, le typage et les schémas de circulation des données.

- Critères d'acceptation (BDD / QA) & Sécurité/RGPD : Source de vérité pour valider la conformité d'un livrable (définition de "Done") et le respect des normes légales/sécurité.

- Spécifications UX/UI & Maquettes : Source de vérité d'interface graphique et de parcours utilisateur (strictement subordonnée aux règles métier et aux normes d'accessibilité).

- Synthèses, notes de travail et brouillons : Simples aides à la compréhension ; si une synthèse ou un compte-rendu contredit un document détaillé de rang supérieur, le document de rang supérieur prime systématiquement.

## 4. Taxonomie Officielle des Statuts de Décision (Gouvernance)

Chaque décision, règle métier et exigence porte l'un des 4 statuts suivants. Inutile d'étiqueter les explications.

- [VERROUILLÉ] : Décision formellement validée par le décideur du projet. Ni une IA ni un développeur ne la remet en cause ou ne la modifie en silence. Une faille ou une incohérence se signale par écrit avant toute modification.

- [PROPOSÉ] : Recommandation structurée et étayée, rédigée et prête à être appliquée, mais demeurant en attente de validation explicite par le responsable du projet.

- [À TESTER] : Hypothèse de travail ou choix technique dont la validité dépend d'un résultat d'expérimentation (prototype, benchmark technique, test d'utilisabilité). Ce statut doit obligatoirement être associé à un critère de décision mesurable et une date de fin d'évaluation.

- [OUVERT] : Question non tranchée. **Bloquante** si la réponse change le périmètre, les données, les droits, une obligation légale ou le coût : elle se règle avant de coder le module. Sinon, elle devient une hypothèse réversible marquée [N6] ou se diffère avec une échéance.

Trois informations différentes, à ne pas confondre : le **statut de la décision** (ci-dessus), l'**état de la preuve** (observé, documenté, hypothèse) et le **résultat du contrôle** (vert, rouge, non vérifiable, sans objet, différé).

Les ADR gardent leur vocabulaire : Proposé = [PROPOSÉ], Accepté = [VERROUILLÉ], Rejeté et Remplacé restent dans l'historique. Ne pas renommer les anciens.

### Identifiants

`EX` exigence (fonction ou qualité), `RM` règle métier, `US` story, `AC` critère rattaché (`US-01.AC2`), `KPI` mesure, `ADR` décision, `CH` changement, `LOT` lot. Un identifiant ne change pas et ne se réutilise pas. Si un projet emploie déjà d'autres sigles, les garder et écrire la correspondance.

## 5. Carte des fiches

La table des fiches et de leurs moments de lecture est dans `SKILL.md` §2.

## 6. Contrôle

La seule liste de contrôle est la porte 1 (points A à I) dans `01-cadrage-cahier-des-charges.md` de `start-here`. Si `start-here` n'est pas installé, vérifier la ligne « Prêt quand » de chaque gabarit de `assets/gabarits/` et le dire.

Traçabilité attendue, dans les deux sens : besoin → exigence → story et règle → critère → lot → test. Chaque version validée porte une date et un numéro ; toute évolution passe par `assets/gabarits/changement.md`.
