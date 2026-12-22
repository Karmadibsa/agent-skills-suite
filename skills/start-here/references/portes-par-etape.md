# Portes par étape : checklists suivies par script

Une **porte** est un point de passage avec une checklist. Tant qu'un point bloquant n'est pas vert, on ne passe pas à l'étape suivante. Les checklists sont des **propositions à valider par le responsable du projet** ; un point [Responsable] ne passe vert qu'avec sa décision.

## Les portes

| Porte | Checklist (`assets/portes/`) | Skill qui la porte | Quand l'ouvrir |
| --- | --- | --- | --- |
| 0 Reprise | `07-reprise-projet.md` | `start-here` (`reprise-audit-refonte.md` § 7) | Reprise suivie par étapes, remise en ligne, passation |
| 1 Cadrage | `01-cadrage-cahier-des-charges.md` | `product-spec-docs`, `project-discovery-validation` | Avant le code à livrer d'un site, d'une appli ou d'un module ; prototype jetable permis |
| 2 Direction artistique et pages d'accueil | `02-direction-artistique-landing.md` | `ux-art-direction` | Avant de produire les pages, ou quand le rendu paraît générique |
| 3 Accessibilité | `03-accessibilite.md` | `ux-ui-design` | Avant prévisualisation et mise en ligne |
| 4 Performance et sobriété | `04-performance-eco-conception.md` | `qa-perf-observability` | Avant mise en ligne, sur le build servi comme en production |
| 5 Juridique | `05-juridique.md` | `legal-compliance` | Avant mise en ligne ou vente |
| 6 Qualité et mise en ligne | `06-qualite-mise-en-ligne.md` | `release-deployment` | Dernière porte, avant tout déploiement |

L'ordre complet, du besoin au contrôle, est dans la fiche 27 de `ux-ui-design`. Le découpage en lots se vérifie à la porte 1 (points 2.x) et avec `check_lots.py` de l'`orchestrateur` ; la fin d'un lot, avec l'`orchestrateur` seul.

## Mode d'emploi (même méthode pour toutes les portes)

Seulement si la demande suit le projet par étapes ; un correctif ponctuel n'en a pas besoin.

1. Depuis la racine du projet : `python <skills>/start-here/assets/portes/porte.py init <skills>/start-here/assets/portes/05-juridique.md --etat .portes/juridique.json` (`<skills>` = dossier où les skills sont installés ; `python scripts/porte.py` si le projet a sa copie). Pour un module ou un petit site, ajouter `--niveau module` : chaque checklist a sa liste courte. Une correction ciblée n'a pas de porte.
2. Remplir en **lecture seule** : `vert` seulement avec une `preuve` (fichier:ligne, sortie de commande, mesure) qui montre que l'**exigence est satisfaite**. Sinon `non_verifiable` avec la raison (« Non fait : ... »). Point [Responsable] : `"par": "<nom de la personne>"`.
   - **Exigence absente = rouge, pas vert.** Une règle qui manque (ex. aucun bloc `prefers-reduced-motion` alors que le site a des animations) est `rouge`.
   - **`sans_objet`** : seulement si la fonctionnalité visée n'existe pas, avec une preuve qui montre cette absence (citation du fichier : « aucune animation dans `index.html` »). Si la fonctionnalité existe, ou si son absence n'est pas établie, le point n'est pas `sans_objet`.
   - **`differe`** : `"raison"` et `"echeance": "AAAA-MM-JJ"`. Un point bloquant différé bloque toujours ; un point conseillé bloque une fois la date passée.
3. Dérogation : `{"raison", "date", "par": "<nom de la personne>"}`, écrite par le responsable.
4. `python scripts/porte.py check .portes/<nom>.json` liste ce qui bloque ; `resume` compte par type.
5. Annoncer : verts prouvés, bloquants restants, `Non fait`. Ne jamais lancer un déploiement tant que la porte 6 n'est pas verte et que le responsable n'a pas dit oui.

Si le script ne peut pas tourner (Python absent), le dire et tenir le même tableau à la main dans `.portes/<nom>.md`, sans inventer d'outil.

## Ordre

Projet neuf : 1 puis 2 avant le code à livrer ; 3, 4 et 5 sur le résultat ; 6 en dernier. Projet existant : 0 d'abord, puis seulement les portes utiles. Une porte sans objet (pas de vente, pas d'interface) se dit, preuve à l'appui, au lieu de se remplir.
