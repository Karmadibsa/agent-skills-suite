> 13 décembre 2026 · **Historique** : audit à 24 skills. État actuel : [HANDOFF](../HANDOFF.md).

# Audit des skills d’interface · 12 et 13 décembre 2026

**Décision principale.** Choisir le skill selon la décision que la personne veut prendre. Pour une page sans caractère, travailler la composition et la preuve du produit avant de changer de palette. Pour une correction locale, conserver les choix validés.

Périmètre initial au commit `6f1b670` de la suite. Contrôle structurel des 24 skills, revue des descriptions de toute la suite et examen approfondi du parcours UI, du routage, des évaluations et de la bibliothèque. Les 13 autres skills n’ont pas fait l’objet d’un audit métier de chaque fiche. Les copies externes, installations personnelles et la production sont hors du périmètre des modifications. Une modification locale préexistante de `website/connaissances/connaissances.js` a été conservée.

## Constats et corrections

Les numéros de ligne désignent la version initiale.

| Priorité | Preuve | Effet possible | Changement |
| --- | --- | --- | --- |
| Haute | `skills/ux-ui-design/SKILL.md:22` et sections 1 et 4 | Le budget de zéro à une fiche pour une retouche se heurte aux lectures systématiques, aux dix étapes et à la validation de maquette. La correction automatique contredit une demande d’audit seul. | Quatre périmètres, sélection par livrable, séparation avis et action. Le socle passe de 3 313 à 2 615 mots. |
| Haute | `skills/start-here/SKILL.md:111` et descriptions des spécialistes | Écran, parcours, marque, vitrine et mouvement se concurrencent. | Dix descriptions révisées, rôles explicites, compléments conditionnels. Généraliste pour la page entière, spécialiste pour un seul problème. |
| Haute | `scripts/run_evals.py:257` et `:304` | L’ensemble trié ne prouve pas quel skill intervient en premier. Un chargement tardif peut masquer un mauvais départ. | Conserver la liste et enregistrer séparément le premier appel Skill ou lecture SKILL.md. Tester cet ordre et les déclenchements indésirables. En cas d’appels parallèles, la mesure reflète l’ordre du flux observé. |
| Haute | `website/composants/library.js:353` | Le document autonome omettait les variables partagées. Certaines valeurs de couleur, de police et de géométrie devenaient invalides. | Inclure le socle de jetons, refuser un fichier manquant et rejouer les quatre nouvelles interactions dans le HTML exporté. Les polices locales du site restent facultatives, avec repli système. |
| Moyenne | `website/composants/library.js:337` | Les fichiers inactifs sortaient de la tabulation, sans touche pour les rejoindre. | Flèches, Début et Fin, focus et relation entre onglet et panneau. |
| Moyenne | `skills/ux-ui-design/references/16-brief-et-gabarits.md:67` | Copier le gabarit le plus proche peut reproduire la même silhouette. Masquer un débordement sur le document peut couper une action. | Choisir le geste et la preuve avant la grille. Corriger la cause du débordement. [Fiche de composition](../../skills/ux-ui-design/references/22-composer-par-le-geste.md). |
| Moyenne | `skills/ux-dataviz-admin/SKILL.md:66` et `skills/ux-motion-design/SKILL.md:72` | Le tracé d’entrée obligatoire retarde la lecture lors de consultations répétées. | Affichage immédiat en exploitation, tracé unique si utile au récit. Le prompt du catalogue suit ce choix. |
| Moyenne | `skills/ux-component-library/SKILL.md:60` | Une installation du seul skill peut manquer de catalogue. Un effet visuel est plus facile à trouver qu’une intention métier. | [Guide autonome de choix](../../skills/ux-component-library/references/05-choisir-par-usage.md), recherche dans les usages et les particularités. |
| Moyenne | `scripts/test_check_components.py:18` | L’exemple positif échouait faute de feuille de jetons. | Exemple aligné et test négatif explicite. |

## Quatre démonstrations de la méthode

| Démo locale | Ce qui donne du caractère | Test décisif |
| --- | --- | --- |
| [Sérigraphie](https://github.com/Karmadibsa/agent-skills-suite/blob/26572789a86c933d65023b569905b588afeb0a71/website/composants/ink-proof/demo.html) | La forme vient de deux passages d’encre sur un dessin vectoriel original. | Enlever les deux passes montre le papier, les remettre restitue le croisement. |
| [Fournil](https://github.com/Karmadibsa/agent-skills-suite/blob/26572789a86c933d65023b569905b588afeb0a71/website/composants/batch-scale/demo.html) | La fiche de pesée donne sa structure au calculateur. | Un pain donne 576 g, deux donnent 1 152 g. Impossible de descendre à zéro. |
| [Cinéma](https://github.com/Karmadibsa/agent-skills-suite/blob/26572789a86c933d65023b569905b588afeb0a71/website/composants/seat-map/demo.html) | L’allée, l’écran et les numéros remplacent la grille de produits. | Deux places donnent 16 €. Retirer la dernière vide le billet. La sélection est locale. |
| [Correspondance](https://github.com/Karmadibsa/agent-skills-suite/blob/26572789a86c933d65023b569905b588afeb0a71/website/composants/transfer-margin/demo.html) | Trois repères sur le même axe rendent visible la marche entre quais. | Un retard de dix minutes épuise la marge. À vingt minutes, le départ est manqué de dix minutes. |

Les exemples sont fictifs. Chaque démo se trouve dans le catalogue avec termes de recherche, usage, limites, réglage, prompt et code. Les noms, couleurs et formes ne constituent pas une nouvelle charte par défaut.

## Ce que les mesures permettent de conclure

- Le contrôle structurel valide les 25 skills après ajout du spécialiste des fondamentaux. Le vérificateur de composants recense 80 entrées prêtes contre 76 au départ. Le corpus passe de 39 cas automatisables sur 115 à 53 sur 126, dont 19 cas de déclenchement. Le cas sur capture TR-7 reste manuel.
- Lors d’une lecture indépendante limitée aux noms et descriptions, le spécialiste attendu figure dans les dix sélections. Sur la librairie, deux propositions ont émergé à palette fixe, choisir depuis les couvertures ou découvrir le livre à partir d’un avis signé. Cette simulation unique ne mesure ni la fiabilité du moteur Claude Code ni une préférence visuelle du public.
- Le contrôle statique sur les composants et les connaissances relève 29 signaux à examiner et aucun signal fort. Les quatre nouveaux dossiers, contrôlés séparément, ne donnent aucun signal sur les huit fichiers HTML et CSS. La revue des interactions s’appuie aussi sur les [Web Interface Guidelines](https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md).
- Les essais interactifs dans Chrome couvrent les nouvelles démos, la navigation clavier, le tactile émulé, les rôles accessibles, le mouvement réduit, le catalogue, la copie simulée et la réouverture des exports. Ils ne remplacent ni lecteur d’écran vocal, ni téléphone physique, ni test utilisateur.

## Pourquoi l’audit général pouvait passer à côté

Dans la version de départ, `skills/full-project-audit/references/01-grille-inspection-multi-domaine.md:44–47` regroupait quatre contrôles UX. Le bloc G couvrait l’organisation des menus mais ses lignes n’avaient pas d’identifiants. Le rapport comptait les lignes de contrôle sans exiger d’observation entre deux états. Le test de chargement du site a réussi 390 fois sur la première passe avec les 80 composants. Aucun de ces passages n’envoyait Échap en cours d’ouverture.

Le [nouveau skill](../../skills/ux-fundamentals-audit/SKILL.md) ajoute une [grille de dix contrôles](../../skills/ux-fundamentals-audit/references/01-parcours-et-preuves.md) par changement d’état. L’audit général passe à huit contrôles UX et identifie ses cinq contrôles de navigation. Il reprend les résultats du spécialiste quand il est installé et possède une grille de repli quand il est absent. Aucun résultat visuel ne compense un blocage de sécurité ou d’accessibilité.

### Application ciblée au catalogue

Scénario local Chrome, 1 280 × 900 et 375 × 812. Filtrer sur « fauteuils », ouvrir le plan de salle par Entrée, le fermer par Échap, recommencer en interrompant l’ouverture. Aucun envoi réel, ni donnée personnelle. Cette vérification concerne le parcours catalogue → fiche → catalogue. La couverture globale de la suite reste partielle.

**P2, interruption ignorée.** Avant correction, l’ouverture verrouillait la fiche durant la transition et le gestionnaire de fermeture annulait Échap pendant ce verrouillage (`website/composants/library.js`, fonctions `openDialog` et gestionnaire `cancel`). Chrome a observé le groupe de transition partagé à l’aller et au retour. Lors de l’interruption, le dialogue était encore ouvert après six secondes. Il fallait redemander la fermeture. Le correctif interrompt l’effet, laisse le DOM se stabiliser puis rejoue la dernière intention. Le test [test_catalog_journey.mjs](https://github.com/Karmadibsa/agent-skills-suite/blob/26572789a86c933d65023b569905b588afeb0a71/scripts/test_catalog_journey.mjs) attend une animation en cours avant de tenter l’interruption.

| Axe | Preuve et portée |
| --- | --- |
| F01–02 | Parcours de consultation locale, sans réservation ni mutation serveur. Contrôles de droits serveur hors de ce parcours. Stockage des autres fonctions du site non audité. |
| F03–04 | Test clavier du retour et inspection de l’arbre des quatre démos. Le lecteur d’écran vocal reste à essayer. |
| F05 | Quatre nouvelles démos contrôlées à 320, 375 et 1 440 px. Toucher simulé à 375 px. La taille de texte a été doublée dans la modale. Le contrôle de tous les états, du zoom navigateur et d’un téléphone physique reste ouvert. |
| F06 | Code masqué puis révélé, sélection d’onglets au clavier, copie en environnement isolé. Le traitement de toutes les erreurs repliées du site reste inconnu. |
| F07–08 | Observation dans le document des groupes de transition sortant et entrant et de leur absence en mouvement réduit. Après correction, Chrome confirme la fermeture, le retour du focus, le filtre conservé et le fragment nettoyé en mode normal et réduit. Le sens perçu du mouvement relève encore d’un test utilisateur. |
| F09 | L’export refuse désormais les fichiers manquants. Deux erreurs 503 simulées ont été suivies d’une reprise réussie, sur le code et sur la démo. Les réponses lentes restent à examiner. |
| F10 | Retour par Échap et retour navigateur vers le déclencheur, avec filtre conservé et fragment nettoyé. La chaîne complète Précédent puis Suivant reste à vérifier. |

Une seconde sélection indépendante sur quatre formulations a distingué le contrôle des fondamentaux, le réglage d’un fondu, l’audit du dépôt et la perte d’orientation. Sur un extrait fictif avec un `div` cliquable, le nouveau skill a relevé l’absence d’activation clavier et a laissé les preuves de rendu et de droits serveur ouvertes.

### Deuxième passe du 13 décembre

**Couverture partielle** sur la [matrice du catalogue](2026-12-13-matrice-catalogue.json). Sur 40 lignes, huit sont sans objet sur ce trajet public qui ne réserve aucune place. Le contrôle local reconnaît 24 observations étayées sur 32 applicables. Les huit lignes encore ouvertes relèvent des annonces vocales et de la perception dans les différents états. Ces chiffres décrivent la couverture du seul parcours examiné. Ils ne constituent pas une note de qualité.

- Le contrôle des deux sens, des preuves et des inconnues est exécutable avec `python skills/ux-fundamentals-audit/scripts/check_coverage.py docs/audit/2026-12-13-matrice-catalogue.json`. Le code 1 est attendu sur cette matrice partielle.
- Enchaîner la fermeture et la sélection du studio a révélé une reprise tardive du focus. La fermeture respecte maintenant la nouvelle destination. Les onglets gardent un repère fixe, la sortie et l’entrée du panneau changent de sens au retour. Fin puis Début en succession rapide conserve la dernière intention.
- En attendant la taille de police réellement calculée, le test a détecté 34 px de débordement interne à 320 px avec le texte doublé. Après correction, la modale du plan de salle tient à 320, 375 et 1 280 px, à 100 % et 200 %. Le contraste minimal mesuré sur le titre et deux légendes est de 8,00 en sombre et 5,85 en clair. Cette mesure ne porte pas sur tous les états interactifs.
- Les 31 tests unitaires locaux sont passés. Les tests de parcours sont intégrés au fichier de configuration CI. Leur exécution hébergée reste à vérifier après intégration.

## Suivi GitHub

Les tickets ci-dessous ont été vérifiés ouverts le 13 décembre 2026. Les modifications testées localement attendent intégration. Les deux derniers tickets portent sur des vérifications à compléter. Le banc Claude Code réel est déjà suivi dans [#8](https://github.com/Karmadibsa/agent-skills-suite/issues/8).

| Issue | Sujet |
| --- | --- |
| [#190](https://github.com/Karmadibsa/agent-skills-suite/issues/190) | Catalogue — Échap ignoré pendant l’ouverture animée d’une fiche |
| [#191](https://github.com/Karmadibsa/agent-skills-suite/issues/191) | Catalogue — La fermeture reprend le focus après le passage à un autre onglet |
| [#192](https://github.com/Karmadibsa/agent-skills-suite/issues/192) | Accessibilité — Le bouton Fermer déborde à 320 px avec le texte doublé |
| [#193](https://github.com/Karmadibsa/agent-skills-suite/issues/193) | Catalogue — Les onglets HTML, CSS et JS ne sont pas tous accessibles au clavier |
| [#194](https://github.com/Karmadibsa/agent-skills-suite/issues/194) | Catalogue — L’export « Tout en un fichier » perd les jetons de style partagés |
| [#195](https://github.com/Karmadibsa/agent-skills-suite/issues/195) | Catalogue — Un échec de lecture peut produire un export de code incomplet |
| [#196](https://github.com/Karmadibsa/agent-skills-suite/issues/196) | Catalogue — Une démo indisponible laisse la fiche sans explication ni reprise guidée |
| [#197](https://github.com/Karmadibsa/agent-skills-suite/issues/197) | Studio — Le passage entre composants et directions artistiques coupe la vue sans repère de mouvement |
| [#198](https://github.com/Karmadibsa/agent-skills-suite/issues/198) | Studio — Les onglets principaux ne répondent pas aux flèches du clavier |
| [#199](https://github.com/Karmadibsa/agent-skills-suite/issues/199) | Site — Les compteurs et métadonnées divergent de l’inventaire réel |
| [#200](https://github.com/Karmadibsa/agent-skills-suite/issues/200) | Skills UX — Une retouche locale peut imposer le parcours complet de conception |
| [#201](https://github.com/Karmadibsa/agent-skills-suite/issues/201) | Audit — Les consignes de correction contredisent la lecture seule |
| [#202](https://github.com/Karmadibsa/agent-skills-suite/issues/202) | Déclenchement — Un mot du contexte concurrence le spécialiste du livrable |
| [#203](https://github.com/Karmadibsa/agent-skills-suite/issues/203) | Évaluations — Un chargement tardif peut masquer une erreur de routage initial |
| [#204](https://github.com/Karmadibsa/agent-skills-suite/issues/204) | Audit UX — La couverture des écrans ne démontre pas la continuité des parcours |
| [#205](https://github.com/Karmadibsa/agent-skills-suite/issues/205) | Conception — Le gabarit proposé trop tôt uniformise les pages |
| [#206](https://github.com/Karmadibsa/agent-skills-suite/issues/206) | Responsive — La recommandation de masquer le débordement peut cacher des commandes |
| [#207](https://github.com/Karmadibsa/agent-skills-suite/issues/207) | Dataviz — L’animation d’entrée imposée à tous les graphiques gêne les vues opérationnelles |
| [#208](https://github.com/Karmadibsa/agent-skills-suite/issues/208) | Composants — Le skill installé seul dépend du catalogue de la vitrine |
| [#209](https://github.com/Karmadibsa/agent-skills-suite/issues/209) | CI — L’exemple de composant valide échoue faute de feuille de jetons |
| [#210](https://github.com/Karmadibsa/agent-skills-suite/issues/210) | Tests UI — Une mesure trop précoce peut valider deux fois le même état |
| [#211](https://github.com/Karmadibsa/agent-skills-suite/issues/211) | Accessibilité — Compléter la preuve de lecture et de manipulation du parcours catalogue → fiche → retour |
| [#212](https://github.com/Karmadibsa/agent-skills-suite/issues/212) | Motion — Qualifier les 29 signaux de durée K5 sur 23 composants |

### Troisième passe du 13 décembre

La version 1.1 de `ux-fundamentals-audit` sépare l’[inventaire des trajets](2026-12-13-trajets-catalogue.json) des observations. Retirer un trajet conserve ses vingt lignes à vérifier. L’inventaire d’exemple reprend les deux tailles du scénario initial. Il reste limité au catalogue. Le mode standard donne **24 contrôles étayés sur 32 applicables**. Le mode strict en donne **20 sur 32** car quatre lignes F09 reposent sur une panne simulée. Les tests de navigation confirment désormais Précédent → Suivant → Précédent à 375 et 1 280 px, dans les deux modes de mouvement.

Le relevé des contrastes sur fond uni fait partie du skill et s’utilise avec Playwright. Sur la fiche du plan de salle à 1 280 px, le libellé de chaque onglet de fichier actif passait à **1,12 pour 1** en clair. Après correction et stabilisation des styles, le rapport est de **16,71 en clair et 18,26 en sombre**. La sélection est soulignée. La recette vérifie aussi le contour de focus et la position du centre des trois onglets, les boutons d’action, de fermeture, de la démo et du bloc de code. Les annonces vocales, le téléphone physique et l’examen de tous les états restent ouverts dans [#211](https://github.com/Karmadibsa/agent-skills-suite/issues/211).

| Nouveau ticket | Défaut reproduit et correction locale |
| --- | --- |
| [#213](https://github.com/Karmadibsa/agent-skills-suite/issues/213) | Le focus retombait sur BODY à l’ouverture d’un poste du budget. Il suit le niveau courant et revient au poste choisi par Retour arrière, Remonter ou le fil d’Ariane. |
| [#214](https://github.com/Karmadibsa/agent-skills-suite/issues/214) | K5 confondait le délai de départ et la durée. Vérification séparée des temps littéraux et correction des numéros de ligne CSS. |
| [#215](https://github.com/Karmadibsa/agent-skills-suite/issues/215) | Le texte sélectionné se confondait avec le fond en thème clair. Les deux couleurs sont désormais issues du bloc de code. |
| [#216](https://github.com/Karmadibsa/agent-skills-suite/issues/216) | Les quatre barres du budget mesuraient 0 px sur mobile. Largeurs observées à 375 px après correction, 279, 122,76, 89,28 et 55,8 px. Les proportions sont testées à chaque niveau. |
| [#217](https://github.com/Karmadibsa/agent-skills-suite/issues/217) | L’inventaire indépendant évite de perdre un trajet entier dans le bilan. |
| [#218](https://github.com/Karmadibsa/agent-skills-suite/issues/218) | La jauge initiale indiquait 58 % en HTML et 56 % en JavaScript. Le départ est aligné sur 56 % et la transition suit le changement de scénario. |
| [#219](https://github.com/Karmadibsa/agent-skills-suite/issues/219) | Une exclusion déclarée sans examen pouvait sortir de la couverture. Elle reste dans les inconnues. |

### Détail des 29 alertes de mouvement de #212

Le [test Chrome des graphiques](https://github.com/Karmadibsa/agent-skills-suite/blob/26572789a86c933d65023b569905b588afeb0a71/scripts/test_charts.mjs) relève la fin programmée de la dernière animation de chaque type avec son décalage, en millisecondes depuis son départ théorique. Il s’agit du temps de construction graphique, distinct du temps de chargement ou du moment où une personne comprend la donnée. Les valeurs initiales étaient identiques sur première visite et rechargement à 1 280 px. Les 29 effets étaient absents en mouvement réduit. Chaque ligne distingue le repère retardé et les informations déjà proposées.

| Démo et usage | Effet et fin programmée avant correction | Accès initial |
| --- | --- | --- |
| annotated-story · suivre un récit | as-draw 760 | Étapes et points visibles, liaison progressive. |
| bullet-chart · comparer à la cible | bul-grow 820, bul-fade 600 | Chiffres présents, mesure puis cible retardées. |
| calendar-heatmap · lire les jours | hm-in 764 | Apparition par colonne, lecture des derniers jours retardée. |
| diverging-bars · comparer les écarts | dv-grow 855 | Axe présent, amplitude retardée. |
| funnel-chart · suivre une conversion | fn-grow 860 | Étapes présentes, comparaison des largeurs retardée. |
| inline-sparkline · lire une tendance | sp-draw 680, sp-dot 780 | Courbe progressive, point final masqué pendant 520 ms puis animé sur 260 ms. |
| intensity-zones · répartir la durée | iz-in 760 | Durées écrites, segments retardés. |
| kpi-tile · consulter un indicateur | kpi-draw 920 | Indicateur disponible, tendance retardée. |
| line-chart · comparer les séries | line-draw 890, line-fade 840 | Tableau disponible, courbes et libellés retardés. |
| overview-detail · lire une période | od-draw 760 | Période disponible, courbe de détail progressive. |
| percentile-strip · situer une valeur | ps-band 580, ps-pop 560 | Intervalle et position du point retardés. |
| project-timeline · repérer les tâches | tl-grow 800 | Libellés présents, durées graphiques retardées. |
| quota-forecast · prévoir le dépassement | qf-in 640 | Valeurs textuelles présentes, jauge progressive. |
| range-bar · lire une distribution | rb-in 800, rb-dot 600 | Plages et médianes retardées. |
| sankey-diagram · comprendre les flux | sk-node 840, sk-flow 1 050 | Tableau disponible, nœuds et connexions progressifs. |
| slope-chart · comparer deux dates | sl-draw 1 000 | Extrémités présentes, liaisons retardées. |
| small-multiples · comparer les profils | sm-draw 680 | Tracés progressifs sur les vignettes. |
| stacked-bars · lire les parts | sb-rise 890 | Comparaison des colonnes retardée. |
| status-history · localiser les incidents | sh-rise 826 | Détail du jour présent, historique retardé. |
| total-breakdown · lire les postes | tb-grow 540 | Montants disponibles, comparaison visuelle retardée. |
| treemap-drill · explorer un budget | tm-in 420 | Rectangles et contenus retardés à chaque niveau. |
| waffle-chart · lire une proportion | waf-in 420 | Cases progressivement visibles. |
| waterfall-chart · suivre les variations | wf-in 865 | Contributions retardées. |

Les 23 démos affichent désormais leurs marques sans animation d’entrée. Le récit déplace la surbrillance au changement d’étape et la carte du budget relie les deux niveaux au geste. La vérification des délais séparés a aussi révélé des décalages de 320 ms dans les barres et de 900 ms dans les anneaux. Ces deux démos suivent le même principe. Sur les **25 graphiques**, 100 chargements ciblés couvrent deux visites et deux modes de mouvement. Le test ignore la remise à zéro globale de 0,01 ms. Le détecteur statique relit 166 fichiers sans signal sur ce périmètre. Il ne valide pas les expressions CSS calculées à l’exécution.

## Reproduire et poursuivre

Depuis la racine du dépôt sous PowerShell avec Chrome et Playwright disponibles.

```powershell
python scripts/check_skills.py --strict
python scripts/check_components.py
python scripts/check_evals.py
python -m unittest discover -s scripts -p 'test_check*.py'
$env:SMOKE_CHANNEL='chrome'
node scripts/smoke_site.mjs
node --test scripts/test_motion_times.mjs
node scripts/smoke_site.mjs --flows --journey --charts
node skills/ux-ui-design/scripts/code_check.mjs website/composants website/connaissances
python skills/ux-fundamentals-audit/scripts/check_coverage.py --inventory docs/audit/2026-12-13-trajets-catalogue.json docs/audit/2026-12-13-matrice-catalogue.json --strict
python scripts/run_evals.py --dry-run --id TR-15,TR-16,TR-17,FA-1
```

Le contrôle de couverture retourne 1 sur cet exemple partiel. Les 35 tests Python, le test Node de K5 et les 390 chargements de la recette générale ont réussi localement. Le mode de préparation local ne lance aucun modèle externe. Les essais Claude Code payants et la comparaison visuelle à l’aveugle n’ont pas été effectués. Pour mesurer la progression, conserver le même contenu sur trois sujets, comparer première action comprise, capacité à revenir au bon état, singularité sans logo et lisibilité sans mouvement. Refaire la mesure sur des formulations inédites et publier aussi les mauvais déclenchements.
