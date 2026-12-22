# 11 — Mesures justes, KPI orientés décision et qualité des données

À charger pour choisir des indicateurs, concevoir un tableau de bord ou vérifier la fiabilité de données affichées (issues #147, #148, #160, #259).

## 1. Types de données et agrégations valides (#147)

| ID | Niveau | Règle | Contre-exemple | Critère de recette |
| --- | --- | --- | --- | --- |
| STAT-01 | [N2] | Adapter le calcul à l'échelle (Stevens) : mode/effectifs sur nominale ; médiane/quantiles sur ordinale ; moyenne/écart-type sur intervalle/ratio | Calculer « moyenne = 3,4 » sur une échelle ordinale (Mauvais / Moyen / Bon) | Chaque métrique respecte son échelle ; effectifs visibles |
| STAT-02 | [N2] | Ne pas résumer un petit effectif (< 30) par un seul pourcentage sans effectif brut ; montrer la dispersion (médiane + min/max ou IQR) si la distribution est asymétrique | Afficher « 67 % de satisfaction » pour 2 réponses sur 3 | Effectif `n=` affiché ; dispersion visible quand utile |
| STAT-03 | [N3] | Comparer à périmètre constant : même dénominateur, même fenêtre temporelle, valeurs manquantes distinguées de zéro | Moyenne calculée en comptant « absent » comme `0` | Traitement explicite des valeurs nulles / absentes |

## 2. Contrats KPI orientés décision (#148)

| ID | Niveau | Règle | Contre-exemple | Critère de recette |
| --- | --- | --- | --- | --- |
| KPI-01 | [N4] | Tout indicateur affiché a une **décision associée** (« si ça passe sous X, on fait Y »), une définition exacte et un propriétaire | Tuile « Utilisateurs inscrits depuis toujours » sans aucune action possible | Chaque KPI du brief indique la décision qui en dépend |
| KPI-02 | [N3] | Associer un **garde-fou** à tout indicateur cible pour prévenir les effets pervers (loi de Goodhart / effet proxy) | Optimiser la vitesse de réponse au détriment du taux d'erreur ou de résolution | Paire « indicateur visé + garde-fou qualité/risque » documentée |
| KPI-03 | [N4] | Séparer vue opérationnelle (« agir maintenant ») et vue analytique (« comprendre une tendance ») et mentionner source et fraîcheur des données | Mélanger alertes temps réel et bilan trimestriel sans date de mise à jour | Horodatage de fraîcheur visible et type de vue annoncé |
| KPI-04 | [N3] | Interdire tout score global composite masquant un défaut critique : exposer séparément les blocants P0 et non-conformités `[N1]`, et distinguer indicateurs avancés (*leading*) et retardés (*lagging*) | Afficher une note « 88/100 » qui moyenne un échec WCAG ou une panne P0 dans un score rassurant | Aucun blocant critique noyé dans une moyenne ; nature *avancé* / *retardé* indiquée |
| KPI-05 | [N3] | Assurer une comparaison historique à périmètre constant (`référence → actuel → cible` sur même fenêtre/cohorte) et expliciter le statut de preuve (**Observé**, **Simulé** ou **Non mesuré**) | Comparer une estimation projetée à un mois réel antérieur ou changer le dénominateur sans le signaler | Périmètre/cohorte constant ; statut de preuve affiché pour chaque indicateur |

### Dictionnaire KPI canonique (#259)

| ID | Indicateur | Question métier | Formule (`numérateur / dénominateur`) | Grain | Source & SLA fraîcheur | Propriétaire | Seuil d'action (`si < X → Y`) | Garde-fou anti-Goodhart | Type (`avancé` / `retardé`) | Preuve (`Observé` / `Simulé` / `Non mesuré`) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `KPI-EX` | *Nom court* | *Décision éclairée* | *`a / b` (unité, filtre)* | *jour / équipe / canal* | *table / API, délai max* | *rôle* | *seuil + action concrète* | *risque qualité surveillé* | *avancé ou retardé* | *Observé / Simulé / Non mesuré* |

## 3. Six dimensions de qualité des données (#160)

Avant d'afficher un graphique ou un KPI, contrôler les six dimensions (DAMA UK, 2013, reprises par le [cadre de qualité des données du gouvernement britannique](https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework)), selon le risque :
1. **Complétude** (% de champs requis non vides) · 2. **Exactitude** (cohérence avec la source réelle) · 3. **Cohérence** (règles croisées : `date_fin >= date_debut`) · 4. **Unicité** (absence de doublons) · 5. **Fraîcheur** (délai depuis dernière mise à jour) · 6. **Validité** (format, bornes, référentiel).

## 4. Sources

- Stevens, S. S. (1946), *On the Theory of Scales of Measurement*, Science [N2].
- NIST Engineering Statistics Handbook (measurement process & data checks) [N3]  ; DAMA UK (2013), six dimensions de qualité, reprises par le *Government Data Quality Framework* [N4].
