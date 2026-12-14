---
title: Séries temporelles, optimisation sous contraintes, risques et épistémologie
issues: "#162, #163, #165, #166"
---

# 14 — Séries temporelles, optimisation sous contraintes, risques et épistémologie

Complète `11` (KPI/échelles) et `13` (causalité/incertitude) dès qu'un écran affiche des prévisions, arbitre des ressources ou justifie une décision chiffrée (`#162`, `#163`, `#165`, `#166`).

## 1. Séries temporelles & prévisions vérifiables (`[TS-01..03]`)

- **[TS-01] Baseline naïve de référence (`#162`)** [N2, N4] : évaluer toute méthode prédictive face à une référence simple (dernière valeur observée *naïve* ou même période l'an passé *naïve saisonnière* ; Hyndman & Athanasopoulos `[N3]`). Si la méthode complexe ne bat pas la baseline hors échantillon, la rejeter.
- **[TS-02] Validation chronologique sans fuite du futur (`#162`)** [N4] : interdire le découpage aléatoire (*random k-fold*) sur séries temporelles ; tester par fenêtre glissante (*rolling-origin*), noter discontinuités (changement de tarif, jour férié, capteur coupé) et distinguer erreur absolue (`MAE` robuste) et `MAPE` (inadaptée près de zéro).
- **[TS-03] Lecture honnête de l'horizon (`#162`)** [N3] : séparer visuellement l'observé du projeté (trait plein vs tireté + bande d'incertitude qui s'élargit avec le temps), normaliser en taux/jours ouvrés si les mois comparés ont des longueurs différentes.

## 2. Optimisation sous contraintes & analyse de risques (`[RISK-01..02]`)

- **[RISK-01] Formulation explicite & test de sensibilité (`#163`)** [N4] :

| Élément à rendre visible | Pourquoi | Erreur classique |
|---|---|---|
| **Objectif & unités** | Savoir ce qui est minimisé/maximisé (coût €, délai j, charge %) | Optimiser un indicateur intermédiaire sans lien métier |
| **Contraintes dures vs souples** | Distinguer seuil bloquant (stock ≥ 0, loi) et préférence ajustable | Masquer les contraintes violées derrière un « meilleur score » |
| **Sensibilité (±20 %)** | Vérifier si le plan tient sous variation réaliste de demande/délai | Livrer un optimum fragile à l'extrême limite de capacité |

- **[RISK-02] Risques sans fausse précision (`#166`)** [N3, N5] : remplacer les notes composites opaques (`score de risque = 73,4/100`) par trois scénarios nommés (*prudent / central / optimiste*), leurs hypothèses éditables, et la probabilité/gravité séparées (matrice simple sans arithmétique factice sur échelles ordinales).

## 3. Assurance analytique & épistémologie (`[EPI-01]`)

- **[EPI-01] Traçabilité du statut de chaque chiffre (`#165`)** [N3] : étiqueter visiblement chaque nombre critique :
  - **Observé** : mesuré directement sur période/périmètre exact ;
  - **Estimé** : reconstitué (moyenne, interpolation) avec règle citée ;
  - **Simulé / Projeté** : issu d'un modèle avec hypothèses modifiables ;
  - **Non vérifié `[N6]`** : donnée manquante ou ordre de grandeur déclaré sans mesure.

## 4. Sources & recette

- **Sources vérifiées** : Hyndman & Athanasopoulos (*Forecasting: Principles and Practice*, baseline naïve et validation temporelle `[N3]`), `decision-reporting` `02-chiffres-preuves-graphiques.md` (statuts observé/simulé/supposé).
- **Recette** : sur toute courbe prédictive, vérifier comparaison à une baseline, séparation visuelle observé/projeté, bande d'intervalle non nulle et panneau éditable des hypothèses.
